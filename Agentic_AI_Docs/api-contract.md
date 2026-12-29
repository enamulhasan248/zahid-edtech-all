# API contract — base `/api/v1` (health at root). Source: Arch §12 + web calls (`apps/web/lib/api/endpoints/*`)
Format: `METHOD path | guard | request → response | DB rules / errors | IDs`. Src tag: **A** Arch §12, **F** web calls it today, **P** proposed (not in Arch, awaits approval).
Guards: Pub public · Any signed-in · Own owner check · Enr `fn_can_access_node` = OK · T course teacher · CA course admin · A PLATFORM_ADMIN · GW SSLCommerz IPN allowlist · WH provider signature. `T`/`CA` also pass for A.
Common: errors `{code,message,details,requestId}` (`error-codes.md`); lists `Page<T>={items,page,pageSize,total}`, `?page&pageSize≤100`; money DECIMAL string; dates UTC ISO; writes send `lockVersion` where the row has one (409 `STALE_WRITE`). `Idem` = `Idempotency-Key` header required (Redis 24 h; same key → first response).

## Health
- `GET /healthz` | Pub | → `{status:'ok'}` | — | X-09 · P(path from Arch §11)
- `GET /readyz` | Pub | → `{mysql,redis,s3}` 200/503 | — | X-09 · P

## Auth (V-05, S-01, T-01, X-07)
- `POST /auth/register` | Pub, throttle | `{email,password,fullName,preferredLocale,anonId?}` → 201 `AuthTokens` + refresh cookie | `EMAIL_TAKEN`, `VALIDATION_FAILED{password:'TOO_SHORT'|'TOO_COMMON'}`; links touches (X-06); outbox verify email | V-05 · A
- `POST /auth/verify-email` | Pub | `{token}` → `{verified:true}` | `TOKEN_EXPIRED`, `TOKEN_ALREADY_USED`, `TOKEN_LOCKED` | V-05 · A
- `POST /auth/resend-verification` | Any, throttle | `{}` → 204 | DB keeps one live token | V-05 · P (W1-09)
- `POST /auth/login` | Pub, throttle | `{email,password}` → `AuthTokens` + cookie | `INVALID_CREDENTIALS`, `ACCOUNT_LOCKED{lockedUntil}`, `ACCOUNT_SUSPENDED`, `TEMP_PASSWORD_EXPIRED`; `auth_events` | S-01 · A F
- `POST /auth/refresh` | cookie + `x-requested-with: shikhi-web` | `{}` → `{accessToken}` + rotated cookie | `SESSION_EXPIRED`, `SESSION_REVOKED`; reuse → family revoked | S-01 · A F
- `POST /auth/logout` | cookie | → 204, cookie cleared | session `LOGOUT` | S-01 · A F
- `POST /auth/forgot` | Pub, throttle | `{email}` → 204 always | outbox reset email | S-01 · A
- `POST /auth/reset` | Pub, throttle | `{token,password}` → 204 | `TOKEN_*`; DB revokes sessions + other tokens | S-01 · A
- `POST /auth/change-password` | Any | `{currentPassword,newPassword}` → `AuthTokens` (other sessions revoked) | `INVALID_CREDENTIALS`; clears `must_change_password` | S-01, T-01 · A

## Me / users / teachers
- `GET /me` | Any | → `AuthUser` (+`courseRoles`) | — | S-01 · F P
- `PATCH /me` | Any | `{fullName?,preferredLocale?,bio?,avatarMediaId?,email?}` → `AuthUser` | `EMAIL_TAKEN`; `email`: staff only, a student gets `VALIDATION_FAILED{email:'NOT_ALLOWED'}`; email change clears verified (DB) + sends verify | S-01 · P
- `GET /teachers` · `GET /teachers/:id` | Pub | → `Page<TeacherProfile>` / `TeacherProfile` (`headline` from `users.headline`) | — | D-046 · F
- `PATCH /me` also takes `headline` and `avatarMediaId: null` (remove photo); `AuthUser` has `bio`, `headline`, `avatarUrl` | D-046
- `POST /me/avatar` | Any | `{filename,mimeType,sizeBytes}` (image) → presigned upload · `POST /me/avatar/:id/complete` → `AuthUser` (asset PUBLIC) | `VALIDATION_FAILED{mimeType:FILE_TYPE}` | D-046

## Catalog (V-01…V-04, #12)
- `GET /courses` | Pub | `CourseQuery{q,language,price,teacherId,sort,page,pageSize}` → `Page<CourseSummary>` | `v_course_catalog` | V-01 · A F
- `GET /courses/:slug` | Pub (optional auth) | → `CourseDetail` (`rating:null`); old slug → body has canonical `slug`, web redirects | 404 | V-02 · A F
- `GET /courses/:slug/outline` | Pub | → `OutlineNode[]` (Redis 10 min) | `v_public_outline` | V-03 · A F
- `GET /search` | Pub | `?q&…CourseQuery` → `Page<CourseSummary>` | inserts `search_logs` | V-01, #12 · A F
- `GET /facts` | Pub | → `{refundDays,methods:('bkash'|'sslcommerz')[]}`: the refund period (0 = no refunds; 7 if never set) and only the payment methods that are on; never the bKash number or any other setting | — (web cache tag `site:facts`, dropped when the refund period or payment methods are saved) | D-062
- Subjects and public details in the catalog answers: `CourseSummary` (also from `/search`, `/me/courses`) has `subject: {id,slug,name,colour,art,sortOrder}|null` (null when unset or hidden); `CourseDetail` also has `offlineStudents` (never part of `studentCount`), `includes: string[]` (`['Lifetime access']` if never edited) and `faq: {q,a}[]`; `TeacherProfile` has `subjects[]` (shown subjects of the teacher's published courses, once each, by `sortOrder`) | D-062

## Learning (S-03, S-04, S-06, V-04, X-03)
- `GET /me/courses` | Any | → `MyEnrollment[]` + course summary | `fn_course_progress` | S-03, S-06 · A
- `GET /me/courses/:courseId/progress` | Own enrollment | → `{percent,lastNodeId,tree:[OutlineNode+{status,completedAt}]}` (works for unpublished course) | `NOT_ENROLLED` | S-06 · A
- `PUT /me/progress/:nodeId` | Enr | `{positionSeconds?,positionPage?,timeSpentSeconds?,completed?}` → progress | keeps highest; `NOT_ENROLLED`, `PROGRESS_NODE_NOT_LESSON`; updates resume pointer | S-06 · A
- `GET /nodes/:id` | Enr (or free preview) | → `{node{…,quizId}, revision{contentKind,title,body,mediaAssetId,estimatedMinutes,attachments[]}|null, prevId, nextId}` | `fn_can_access_node`: 404 / `NOT_ENROLLED` | S-03, S-04, V-04 · A
- `GET /media/:id/url` | Enr | `?nodeId` → `{kind,mimeType,url,expiresAt}` (`Cache-Control: no-store`); file must be in that lesson's live revision | logs `media_access_logs`; `MEDIA_NOT_READY`, 404 not in lesson | X-03 · A
- `GET /media/:id/public` | Pub | → 302 to a 5-min signed URL; only PUBLIC images (course thumbnails, avatars); `thumbnailUrl`/`avatarUrl` point here | 404 otherwise | V-01 · P (D-043)

## Quizzes — student (S-05)
- `GET /quizzes/:id` | Enr | → settings + question count + my attempts summary | — | S-05 · P
- `POST /quizzes/:id/attempts` | Enr | `{}` → attempt (snapshot, no answers key); returns the open one if `IN_PROGRESS` | `QUIZ_ATTEMPTS_EXHAUSTED`; teacher → `is_teacher_preview` | S-05 · A
- `GET /attempts/:id` | Own | → attempt + saved answers (+ review if submitted and `showCorrectAnswers`) | — | S-05 · P
- `PUT /attempts/:id/answers` | Own | `{answers:[{questionId,selectedOptionIds[]}]}` → 204 | `ATTEMPT_FINAL`, `INVALID_ANSWER`, `QUESTION_NOT_IN_QUIZ` | S-05 · A
- `POST /attempts/:id/submit` | Own | `{}` → result `{scorePoints,maxPoints,scorePercent,passed}` | grades then submits; `ATTEMPT_FINAL` | S-05 · A
- `GET /me/attempts` | Any | `?quizId` → attempt list | — | S-05 · A

## Checkout (S-02, S-07, X-01, X-02)
- `POST /coupons/check` | Any, throttle | `{courseId,code}` → `{discountAmount,totalAmount}` | `COUPON_*` (pre-check; DB final at order) | S-02 · A
- `POST /orders` | Any, Idem | `{courseId,expectedPrice,couponCode?,anonId?}` → `Order` (PAID at once if 0 BDT) | `EMAIL_NOT_VERIFIED`, `ALREADY_ENROLLED`, `OWN_COURSE`, `COURSE_NOT_PURCHASABLE`, `PRICE_MISMATCH`, `COUPON_*`, `ORDER_TOTAL_BELOW_GATEWAY_MIN`; existing PENDING for course → 200 that order | S-02 · A
- `POST /orders/:id/pay` | Own, Idem | `{}` → `{gatewayUrl}` | `PAYMENT_METHOD_UNAVAILABLE` (SSLCommerz off), `ORDER_EXPIRED`, `ORDER_NOT_PAYABLE`, `PAYMENT_ATTEMPTS_EXCEEDED`, `PAYMENT_AMOUNT_MISMATCH` | X-01 · A
- `GET /payment-methods` | STUDENT | → the methods that are on, with the bKash number, account type, QR link and instructions | — | D-059
- `POST /orders/:id/bkash` | Own, Idem | `{payerNumber,transactionId}` → order; payment ON_HOLD until reviewed. Bangla digits, spaces, `+88` and small letters are accepted | `PAYMENT_METHOD_UNAVAILABLE`, `TRANSACTION_ID_USED`, `ORDER_EXPIRED`, `ORDER_NOT_PAYABLE`, `PAYMENT_ATTEMPTS_EXCEEDED` | D-059
- `GET /orders/:id` | Own | → order + payments + refunds + `enrolled` (result page polls) | 404 | S-07, X-02 · P
- `GET /me/orders` | Any | `?status` → `Page<OrderSummary>` | — | S-07 · A

## SSLCommerz (X-01, X-02) — raw message stored first, `verify_sign` checked, validation API called, store password stripped
- `POST /payments/sslcommerz/ipn` | GW | form → 200 | shared idempotent handler; `PAYMENT_AMOUNT_MISMATCH` | X-01 · A
- `GET /payments/stub/checkout?tran_id` | Pub, `PAYMENT_GATEWAY=stub` and not production | → HTML stand-in for the hosted page (Pay / Fail / Cancel post the gateway's form) | 404 otherwise | X-01 local · P (D-038)
- `POST /payments/sslcommerz/success\|fail\|cancel` | Pub (browser POST from gateway page) | form → 303 `WEB_ORIGIN/{locale}/checkout/result?order=` | same handler for success; fail/cancel only mark attempt | X-01, X-02 · A

## Studio — courses (T-02, CA-01…CA-04, T-09)
- `GET /studio/courses` | TEACHER | → my courses `{status,myRole,students,updatedAt}` | — | T-02 · P
- `POST /courses` | TEACHER/A | `{title,language,slug?,subtitle?,overview?,thumbnailMediaId?}` → course (creator = CA); takes no `subjectId`, set it with `PATCH` | `SLUG_TAKEN`, `DUPLICATE{title:'TAKEN'}` (another live course has this name), `COURSE_MUST_START_AS_DRAFT` | T-02 · A
- `GET /studio/courses/:courseId` | T | → full course + `myRole` + `lockVersion` | — | T-02 · P
- Every course answer on the studio and admin routes (studio list and detail, create, `PATCH`, admin list and detail) also has `subjectId` (kept while the subject is hidden), `offlineStudents`, `includes`, `faq` | D-062
- `GET /studio/subjects` | TEACHER/A with `studio.courses.view` or `admin.courses.view` | → shown subjects `{id,slug,name,colour,art,sortOrder}[]` by `sortOrder` | — | D-062
- `PATCH /courses/:courseId` | T (`price`: CA with `studio.pricing.setPrice`, or A with `admin.courses.setPrice`, D-057; price plus other fields needs both permissions) | `{lockVersion,title?,subtitle?,overview?,thumbnailMediaId?,subjectId?,slug?,language?,price?}` → course (`subjectId`: a shown subject or the hidden one the course already has; null clears it; needs `studio.courses.update`) | `VALIDATION_FAILED{subjectId:'INVALID'}`, `STALE_WRITE`, `SLUG_TAKEN`, `DUPLICATE{title:'TAKEN'}`, `PRICE_BELOW_GATEWAY_MIN`, `COURSE_FIELD_IMMUTABLE`; revalidate | T-02, CA-03 · A
- `POST /courses/:courseId/publish` · `/unpublish` | CA (unpublish: CA or A) | `{reason?}` → course | `COURSE_HAS_NO_PUBLISHED_LESSONS`; outbox `COURSE_PUBLISHED`; revalidate | CA-02, A-03 · P
- `DELETE /courses/:courseId` | CA | `{reason}` → 204 (soft) | `COURSE_HAS_ACTIVE_ENROLLMENTS` | CA-02 · P
- `GET /courses/:courseId/teachers` | T · `POST` | CA | `{userId}` · `DELETE /courses/:courseId/teachers/:userId` | CA | `TEACHER_ROLE_REQUIRED`, `CANNOT_REMOVE_COURSE_ADMIN`; role cache bust | CA-01 · A(POST) P
- `GET /studio/teachers` | CA, A (`admin.courses.changeAdmin`) | `?q` → active teachers `{id,fullName,email}` (add-teacher and change-course-admin search) | — | CA-01 · P
- `GET /courses/:courseId/history` | CA | `?page&table&actor&from&to` → `Page<AuditRow>` on `course_id` | — | CA-04, X-08 · A
- `GET /courses/:courseId/enrollments` | T | → summary + `Page<{studentName,progressPercent,enrolledAt,completedAt}>` (names only) | — | T-09 · A
- `GET/POST /courses/:courseId/coupons` · `PATCH /coupons/:id` | CA with `studio.pricing.*` (off by default, D-057) | coupon fields → coupon | `COUPON_FORBIDDEN`, `COUPON_IN_USE`, `COUPON_LIMIT_BELOW_USAGE` | CA-03 · A(POST) P
- `GET /studio/earnings` | TEACHER | → own shares, earned, paid, balance, payouts | — | A-08 (W2-19 NEW) · P

## Studio — content, media, quiz builder (T-03…T-08)
- `GET /courses/:courseId/nodes` | T | → full tree incl. drafts (`lockVersion`, `status`, `hasDraft`) | — | T-03 · P
- `POST /nodes` | T | `{courseId,parentId,nodeType,title,sortKey}` → node (QUIZ also creates `quizzes` row) | `INVALID_TREE`, `PARENT_DELETED`, `SORT_KEY_CONFLICT` | T-03, T-05 · A
- `PATCH /nodes/:id` | T | `{lockVersion,title?,parentId?,sortKey?,isFreePreview?}` → node | `STALE_WRITE`, `INVALID_TREE`, `NODE_DELETED`, `SORT_KEY_CONFLICT` | T-03, T-08 · A
- `GET /nodes/:id/revisions` | T | → `{draft,live}` | — | T-06 · P
- `POST /nodes/:id/draft` | T | `{lockVersion?,title,contentKind,body?,mediaAssetId?,estimatedMinutes?,attachments?[]}` → draft (upsert single draft) | `STALE_WRITE`, `MEDIA_KIND_MISMATCH`, `MEDIA_FROM_OTHER_COURSE`, `NODE_DELETED` | T-04, T-06 · A
- `POST /nodes/:id/publish` · `/unpublish` | T | `{}` → node (`sp_publish_lesson` / status for containers & quiz) | `NO_DRAFT_TO_PUBLISH`, `MEDIA_NOT_READY`, `LESSON_NOT_PUBLISHABLE`, `REVISION_EMPTY`, `QUIZ_INVALID`; revalidate | T-06 · A(publish) P
- `POST /courses/:courseId/nodes/publish` | T | `{nodeIds[]}` (1–5000) → `{published,skipped:[{id,code}]}`; publishes pending items and their parents, each in its own transaction; ids that are deleted or from another course are ignored | per item in `skipped`: same codes as single publish | T-06 · A
- `DELETE /nodes/:id` | T | → `{deleteBatchId,count}` (`sp_soft_delete_node`) | `NODE_ALREADY_DELETED` | T-06, T-07 · A
- `GET /courses/:courseId/deleted` | T | → deleted batches | — | T-07 · P
- `POST /media/uploads` | T | `{courseId,kind,filename,mimeType,sizeBytes}` → `{assetId,upload:{url,fields}\|{providerUploadUrl}}` | type/size → `VALIDATION_FAILED` | T-04 · A
- `POST /media/uploads/:id/complete` | T | `{}` → asset (S3 head → READY; video → PROCESSING) | — | T-04 · A
- `POST /media/webhooks/:provider` | WH | provider body → 204 → `media` queue | — | T-04 · P
- `GET /courses/:courseId/media` · `DELETE /media/:id` | T | → assets + where used / 204 | `MEDIA_IN_USE` | T-04 (W2-10 NEW) · P
- `GET /studio/quizzes/:id` · `PATCH /quizzes/:id` | T | settings `{lockVersion,passPercent,maxAttempts,…}` | `STALE_WRITE`, `QUIZ_IMMUTABLE` | T-05 · P
- `POST /quizzes/:id/questions` · `PATCH/DELETE /questions/:id` | T | `{questionType,prompt,explanation?,points,sortKey,options:[{id?,label,isCorrect,sortKey}]}` | `QUESTION_DELETE_FORBIDDEN` (soft only), `QUIZ_INVALID` at publish | T-05 · P

## Brief NEW items (D-046)
- `GET /reviews` | Pub | `?courseId&minRating&page` → `Page<Review>` (visible only; `author.fullName`) · `CourseDetail.rating` = `{average,count}` or null
- `GET/PUT /me/reviews/:courseId` | Any (PUT: ACTIVE enrollment) | `{rating 1–5, body?}` → review (one per student per course, final once sent) | `NOT_ENROLLED`, `DUPLICATE` (already reviewed)
- `POST /admin/reviews/:id/hide` `{reason}` · `/show` · `GET /admin/reviews?courseId&status` | A
- `POST /contact` | Pub, 5/min | `{name,email,message,locale?}` → 204 · `GET /admin/contact-messages?status` · `POST /admin/contact-messages/:id/handle` | A
- `POST /nodes/:id/restore-request` | T | `{reason?}` → request | `NODE_NOT_DELETED`, `NOT_BATCH_ROOT`, `DUPLICATE` (one open per batch); deleted lists carry `restoreRequest`, `deletedByName`; admin restore closes it; `POST /admin/restore-requests/:id/decline {reason}`
- `GET /me/courses/:courseId/certificate` | Own, completed | → `{certificateNo,studentName,courseTitle,teachers[],completedAt}` | 404 until 100 %

## Admin (A only; A-01…A-08)
- `GET /admin/users` `?role&status&q` · `GET /admin/users/:id` (orders, enrollments, sign-ins) | → users | — | A-02 · A
- `POST /admin/teachers` | `{email,fullName,preferredLocale,bio?,sendWelcome}` → `{user,tempPassword}` (shown once) | `EMAIL_TAKEN` | A-01, T-01 · A
- `POST /admin/users/:id/suspend\|reactivate\|deactivate` | `{reason}` → user | `LAST_PLATFORM_ADMIN`, `STATUS_REASON_REQUIRED`; DB revokes sessions | A-02 · P
- `POST /admin/users/:id/reset-password` | `{mode:'email'\|'temp'}` → 204 / `{tempPassword}` | — | A-02 · P
- `GET /admin/users/:id/history` | `?page` → audit on `target_user_id` | — | A-02, X-08 · P
- `GET /admin/courses` · `GET /admin/courses/:id` | → courses | — | A-03 · P
- `PUT /admin/courses/:id/admin` | `{userId,reason}` → course | `INVALID_COURSE_ADMIN` | A-03 · A
- `PUT /admin/courses/:id/public-details` | `admin.courses.editPublic` | `{lockVersion,subjectId,offlineStudents,includes,faq}`, all required, the whole set is replaced: `subjectId` UUID or null; `offlineStudents` whole number 0–100000; `includes` at most 6 lines of 1–80; `faq` at most 10 `{q (1–120), a (1–400)}` → the admin course, as `GET /admin/courses/:id` | `STALE_WRITE`, `VALIDATION_FAILED` (`subjectId:'INVALID'`: unknown, or hidden and not the course's own), `NOT_FOUND` (also a deleted course) | D-062
- `GET /admin/subjects` | `admin.subjects.view` | → all subjects, hidden too, by `sortOrder`: `{id,slug,name,colour,art,sortOrder,isActive,courseCount}[]` (`courseCount` = courses not deleted) | — | D-062
- `POST /admin/subjects` | `admin.subjects.update` | `{name (1–40),colour: amber|coral|azure|leaf|cream,art: physics|chemistry|math|biology|ict|other}` → the whole list (added last; the slug is made from the name and never changes) | `DUPLICATE{name:'TAKEN'}` (letter case ignored, hidden ones count), `VALIDATION_FAILED{name:'RESERVED'}` ("Other", "All") | D-062
- `PATCH /admin/subjects/:id` | `admin.subjects.update` | `{name?,colour?,art?,isActive?}` (null refused) → the whole list; there is no delete, `isActive:false` hides | `NOT_FOUND`, `DUPLICATE{name:'TAKEN'}`, `VALIDATION_FAILED{name:'RESERVED'}` | D-062
- `PUT /admin/subjects/order` | `admin.subjects.update` | `{ids[]}` (every subject, in the new order) → the whole list | `VALIDATION_FAILED{ids:'INVALID'}` | D-062
- `GET /admin/deleted` · `POST /admin/nodes/:id/restore` | `{reason}` (`sp_restore_node`) | `NOT_BATCH_ROOT`, `PARENT_DELETED`, `SORT_KEY_CONFLICT` (move the live sibling first: deleted nodes are frozen), `NODE_NOT_DELETED` | A-03, T-07 · A
- `GET/POST /admin/enrollments` · `POST /admin/enrollments/:id/revoke` | `{userId,courseId,reason}` / `{reason}` | `GRANT_FORBIDDEN`, `ALREADY_ENROLLED` | A-04 · A
- `GET /admin/enrollments/students` `?q` (2 to 100 characters) → up to 10 active students `{id,fullName,email}` · `GET /admin/enrollments/courses` `?q` (optional, up to 100) → up to 20 courses that are not deleted `{id,title,status}` | need only `admin.enrollments.grant` | `VALIDATION_FAILED` | A-04 · D-063
- `GET /admin/orders` · `GET /admin/orders/:id` (payments, refunds, shares, ledger, gateway events) | — | A-05 · A
- `GET /admin/payments` `?tab=review\|duplicates\|stuck\|failed` · `POST /admin/payments/:id/release\|refuse` | `{note}` | `REVIEW_REQUIRED`, `PAYMENT_INVALID_TRANSITION`, `PAYMENT_FINAL` (already reviewed) | A-05 · A. Rows carry `student`, `method`, `payerAccount`, `transactionId`. Refusing a bKash payment makes it FAILED and emails the note to the student (D-059)
- `GET /admin/payment-methods` · `PUT /admin/payment-methods/bkash` | Super Admin only (others 404) | `{enabled,number,accountType: PERSONAL\|MERCHANT,qrUrl?,instructions?}` | `VALIDATION_FAILED` | D-059
- `GET /admin/marketing` · `PUT /admin/marketing` | Super Admin only (others 404) | `{enabled,pixelId,accessToken?,testEventCode,domainCode,googleCode}` → the same with `hasToken` instead of the token; empty token = keep | `VALIDATION_FAILED` | D-060
- `POST /admin/marketing/test` | Super Admin only | → `{sent,error}`, `error` in Meta's words; needs a saved test event code | `VALIDATION_FAILED` | D-060
- `GET /marketing` | Public | → `{origin,pixelId,domainCode,googleCode}`; `pixelId` null while off | — | D-060
- `GET /admin/refunds` · `POST /admin/refunds` (Idem) | `{orderId,amount,reason,method,revokeAccess,overrideWindow?,overrideReason?,externalReference?}` | `REFUND_EXCEEDS_PAID`, `REFUND_WINDOW_CLOSED`, `REFUND_REF_REQUIRED` | A-06 · A
- `POST /admin/refunds/:id/complete\|cancel` (Idem) | `{externalReference}` (manual) | `REFUND_INVALID_TRANSITION` | A-06 · P
- `GET/POST /admin/coupons` · `PATCH /admin/coupons/:id` | platform/any-course coupon, pause/resume | `COUPON_*` | A-06 · P
- `GET/POST /admin/revenue-shares` | `{courseId,teacherId,sharePercent,effectiveFrom}` (closes previous) | `REVENUE_SHARE_OVERLAP`, `_OVER_100`, `_NOT_A_TEACHER` | A-08 · A
- `GET /admin/payouts` (`v_teacher_balances`) · `GET /admin/payouts/teachers/:id` (shares, earnings, payouts) · `POST /admin/payouts` (Idem) · `POST /admin/payouts/:id/cancel` · `POST /admin/earnings/adjustments` | `PAYOUT_EXCEEDS_BALANCE`, `EARNING_ADJUSTMENT_FORBIDDEN` | A-08 · A
- `GET /admin/ledger` | → balances, reconciliation, entries | — | A-08, X-01 · P
- `GET/POST /admin/ad-spend` · `PATCH/DELETE /admin/ad-spend/:id` | `{spendDate,channel,campaign,amount,note}` | — | #5 · A
- `GET /admin/analytics/{overview,acquisition,courses,sales,engagement}` | `?from&to&courseId` → metric series (map in `requirements-trace.md`) | — | A-07, #1–#12 · A
- `GET /admin/audit` | `?table&actor&from&to&page` | — | X-08 (W3-23) · P
- `GET /admin/jobs` · `POST /admin/jobs/:queue/:jobId/retry` | → queue counts, DLQ, outbox backlog, last backup | — | Arch §9 (W3-24) · P
- `GET /admin/settings` · `PATCH /admin/settings/:key` | `{value,reason}`; `value` is a JSON number (text is refused), and a whole number for `refund_window_days` (0–60, 0 = no refunds), `max_payment_attempts`, `max_login_failures` | `VALIDATION_FAILED{value:'INVALID'}` (with `bounds`), `NOT_FOUND` (unknown key) | W3-22 NEW · P · D-062
- `GET /admin/monitoring/{sharing,sign-ins,emails}` | views / logs | — | W3-25 NEW · P

## Analytics (X-06, #1–#3)
- `POST /analytics/touch` | Pub, throttle | `{anonId,utmSource?,utmMedium?,utmCampaign?,utmContent?,utmTerm?,fbclid?,gclid?,ttclid?,referrer?,landingPath}` → 204 | channel mapped server-side; IP hashed (daily salt) | X-06, #1 · A
- `POST /analytics/events` | Pub, throttle | `{events:[{eventUid,name,anonId,occurredAt,pagePath?,courseId?,nodeId?,engagedMs?,properties?}]}` (≤50) → 202 | bots dropped, time clamped, dedupe `event_uid` | #2, #3 · A

## Mismatches / open items (await approval)
1. Web calls `GET /me`, `GET /teachers[/:id]` — not in Arch §12 → add (P).
2. Web `client.ts` makes a new `Idempotency-Key` per `send()` (double click and refresh-retry get different keys) → key must be created once per user action and reused (FE fix).
3. SSLCommerz success/fail/cancel are browser POSTs, so an IP allowlist only fits the IPN route; redirects are trusted only after the validation API.
4. Web needs a revalidate route (e.g. `POST /api/revalidate` with secret) for the API's `revalidateTag('course:<id>')` → FE task.
5. `fn_can_access_node` reasons → HTTP: `NODE_NOT_FOUND`/`NODE_NOT_VISIBLE` → 404 `NOT_FOUND`; `LOGIN_REQUIRED`/`NOT_ENROLLED` → 403 `NOT_ENROLLED` (paywall); `USER_NOT_ACTIVE` → 403.
6. Web lacks codes `REVENUE_SHARE_OVER_100`, `DUPLICATE`, `INVALID_DATA`, `IDEMPOTENCY_IN_PROGRESS` (see `error-codes.md`).
7. `POST /orders` sends `expectedPrice` (the price the page showed) only so the DB can raise `PRICE_MISMATCH`; the DB recomputes every amount.
