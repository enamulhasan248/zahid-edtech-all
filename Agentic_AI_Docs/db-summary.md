# DB summary — full: `prisma/schema.prisma`, DB doc (README.md)
Conventions: ids UUIDv7 `string` (logs/ledger `bigint` → string in JSON); money DECIMAL(12,2) BDT → **string** in API; datetimes UTC ISO; TS camelCase. Soft delete = `deletedAt`. Optimistic lock = `lockVersion`. Never edit/paste schema here.

## Enums (exact values)
| Enum | Values |
|---|---|
| UserRole | STUDENT, TEACHER, PLATFORM_ADMIN |
| UserStatus | ACTIVE, SUSPENDED, DEACTIVATED |
| Locale | en, bn |
| MarketingChannel | DIRECT, ORGANIC_SEARCH, FACEBOOK, INSTAGRAM, YOUTUBE, TIKTOK, LINKEDIN, GOOGLE_ADS, EMAIL, REFERRAL, OTHER |
| CourseStatus / NodeStatus | DRAFT, PUBLISHED, UNPUBLISHED |
| CourseTeacherStatus | ACTIVE, REMOVED |
| NodeType | CHAPTER, SECTION, SUBSECTION, LESSON, QUIZ |
| RevisionStatus | DRAFT, PUBLISHED, SUPERSEDED |
| ContentKind | TEXT, PDF, VIDEO, IMAGE, FILE |
| MediaKind / MediaProvider | VIDEO, PDF, IMAGE, FILE / S3, CLOUDFLARE_STREAM, BUNNY_STREAM |
| MediaStatus | PENDING_UPLOAD, PROCESSING, READY, FAILED, DELETED |
| QuestionType | SINGLE_CHOICE, MULTIPLE_CHOICE, TRUE_FALSE |
| AttemptStatus | IN_PROGRESS, SUBMITTED, ABANDONED |
| EnrollmentStatus / Source | ACTIVE, REVOKED / PURCHASE, MANUAL_GRANT, FREE |
| ProgressStatus | IN_PROGRESS, COMPLETED |
| DiscountType | PERCENT, FIXED |
| OrderStatus | PENDING, PAID, CANCELLED, EXPIRED, PARTIALLY_REFUNDED, REFUNDED |
| PaymentStatus | INITIATED, PENDING, VALIDATED, FAILED, CANCELLED, EXPIRED, ON_HOLD, DUPLICATE, REJECTED |
| PaymentMethod | SSLCOMMERZ, BKASH |
| RefundStatus / Method | REQUESTED, PROCESSING, COMPLETED, FAILED, CANCELLED / GATEWAY, MANUAL |
| EarningType / PayoutStatus | SALE, REVERSAL, ADJUSTMENT / PAID, CANCELLED |
| PayoutMethod | BANK_TRANSFER, BKASH, NAGAD, ROCKET, CASH, OTHER |
| AuditOperation / ActorType | INSERT, UPDATE, DELETE, SOFT_DELETE, RESTORE / USER, SYSTEM, DB_DIRECT |

## Core entities (FE-relevant fields)
| Entity | Key fields | Relations |
|---|---|---|
| User | email, emailVerifiedAt, fullName, role, status, statusReason, preferredLocale, bio, avatarMediaId, mustChangePassword, tempPasswordExpiresAt, lockedUntil, lastLoginAt, signupTouchId | courses (admin), teaching, enrollments, orders |
| Course | slug, title, subtitle, overview (Tiptap JSON), language, thumbnailMediaId, subjectId (null = none), offlineStudents (0–100000), extras (JSON `{includes,faq}`, null = never edited), price, currency, status, courseAdminId, publishedAt, deletedAt, lockVersion | teachers, nodes, coupons, orders, enrollments |
| Subject | slug (unique, never changes), name (40), colour (amber, coral, azure, leaf, cream), art (physics, chemistry, math, biology, ict, other), sortOrder, isActive (hidden, never deleted) | courses |
| CourseSlugRedirect | old slug → course | course |
| CourseTeacher | courseId, userId, status, showOnCoursePage, displayOrder, addedAt | course, user |
| ContentNode | courseId, parentId, nodeType, depth (0–3), sortKey (fractional), title, status, isFreePreview, publishedAt, deletedAt, deleteBatchId, lockVersion | parent/children, revisions, quiz |
| ContentRevision | nodeId, revisionNo, status, contentKind, title, body (JSON), mediaAssetId, estimatedMinutes, publishedAt, lockVersion | attachments, mediaAsset |
| ContentRevisionAttachment | revisionId, mediaAssetId, label, sortOrder | media |
| MediaAsset | courseId, kind, provider, originalFilename, mimeType, sizeBytes, durationSeconds, pageCount, width, height, status, visibility, errorMessage | course |
| Quiz | nodeId, passPercent, shuffleQuestions/Options, showCorrectAnswers, timeLimitSeconds, maxAttempts, version | questions, attempts |
| QuizQuestion / QuizOption | questionType, prompt (JSON), explanation, points, sortKey / label, isCorrect, sortKey | quiz / question |
| QuizAttempt | quizId, userId, attemptNo, status, questionsSnapshot, scorePoints, maxPoints, scorePercent, passed, isTeacherPreview, startedAt, submittedAt | answers |
| QuizAttemptAnswer | questionId, selectedOptionIds (JSON array), isCorrect, pointsAwarded | attempt |
| Enrollment | userId, courseId, status, source, orderId, grantReason, grantedAt, revokedAt, revokeReason, lastNodeId, lastAccessedAt, completedAt | one per user+course, ever |
| LessonProgress | nodeId, status, positionSeconds, positionPage, timeSpentSeconds, lastViewedAt, completedAt | user, node |
| Coupon | code, courseId (null = platform), discountType, discountValue, maxDiscountAmount, minOrderAmount, maxRedemptions, perUserLimit, activeRedemptions, startsAt, endsAt, isActive | redemptions |
| Order | orderNo (`ORD-2026-000123`), status, courseTitle, listPrice, discountAmount, totalAmount, refundedAmount, couponCode, expiresAt, paidAt | payments, refunds, enrollments, redemption |
| Payment | tranId, amount, status, method, payerAccount (bKash number paid from), bankTranId (bKash transaction ID), cardType/Brand, riskLevel, failureReason, requiresReview, reviewNote, initiatedAt, validatedAt, failedAt | order, refunds |
| Refund | amount, method, status, reason, revokeAccess, overrideWindow, overrideReason, externalReference, requestedAt, completedAt | order, payment |
| CourseRevenueShare | courseId, teacherId, sharePercent, effectiveFrom, effectiveTo | — |
| TeacherEarning / TeacherPayout | entryType, baseAmount, sharePercent, amount / amount, status, method, reference, paidAt | teacher |
| AdSpend | spendDate, channel, campaign, amount, note | — |
| SearchLog | query, resultCount, locale | — |
| AuditLog | occurredAt, tableName, rowId, operation, appAction, courseId, targetUserId, changedColumns, oldValues, newValues, actorType, actorUserId, source | (no FK) |
| PlatformSetting | key, value (JSON), description | — |
Also (BE-mostly): AuthSession, VerificationToken, AttributionTouch, AnalyticsEvent, AnalyticsDaily{Source,Course}, Notification{Log,Suppression}, OutboxEvent, AuthEvent, PaymentGatewayEvent, MediaAccessLog, TransactionLog, OrderNumberCounter.

## Subjects and public course details (migration `20261229000000_subjects`, D-062)
Table `subjects`; `courses` gains `subject_id` (indexed, FK RESTRICT), `offline_students` (unsigned, default 0) and `extras` (JSON). The migration runs the DDL, then the regenerated audit triggers (`002_audit_triggers.sql`, now 27 tables; `subjects` has insert, update and delete triggers), then `012_subjects.sql`: CHECKs on colour, art, offline students ≤ 100000 and extras (object or null); seeds Physics, Chemistry, Higher Math, Biology, ICT; gives each present course a subject by its title, first match in that order (no match = none, shown as "Other"). Seeding is audited with source `migration`, action `SUBJECTS_ADDED`. The API's audit actions: `SUBJECT_CREATED`, `SUBJECT_CHANGED`, `SUBJECTS_REORDERED`, `COURSE_PUBLIC_DETAILS`.

## Tree rules (UI must mirror)
CHAPTER at root → SECTION in chapter → SUBSECTION in section; LESSON/QUIZ under any of the three; depth ≤ 3. One DRAFT + one PUBLISHED revision per lesson. Delete = subtree batch; restore = exact batch.

## DB error codes the UI must translate (DB doc "Edge cases")
EMAIL_NOT_VERIFIED, ALREADY_ENROLLED, OWN_COURSE, COURSE_NOT_PURCHASABLE, PRICE_MISMATCH, TOTAL_MISMATCH, PRICE_BELOW_GATEWAY_MIN, ORDER_TOTAL_BELOW_GATEWAY_MIN, COUPON_EXHAUSTED, COUPON_IN_USE, COUPON_FORBIDDEN, ORDER_EXPIRED, PURCHASE_NOT_PAID, PAYMENT_AMOUNT_MISMATCH, REFUND_EXCEEDS_PAID, REFUND_WINDOW_CLOSED, REFUND_REF_REQUIRED, MEDIA_NOT_READY, MEDIA_KIND_MISMATCH, MEDIA_FROM_OTHER_COURSE, MEDIA_IN_USE, QUIZ_INVALID, QUIZ_ATTEMPTS_EXHAUSTED, ATTEMPT_FINAL, NOT_ENROLLED, NODE_DELETED, PARENT_DELETED, NOT_BATCH_ROOT, SORT_KEY_CONFLICT, COURSE_HAS_NO_PUBLISHED_LESSONS, COURSE_HAS_ACTIVE_ENROLLMENTS, TEACHER_ROLE_REQUIRED, INVALID_COURSE_ADMIN, LAST_PLATFORM_ADMIN, USER_HAS_TEACHING_ASSIGNMENTS, TOKEN_LOCKED, PAYOUT_EXCEEDS_BALANCE, STALE_WRITE (API). Full list (≈140 DB + API codes, incl. COUPON_NOT_FOUND/EXPIRED/INACTIVE/NOT_STARTED/NOT_FOR_COURSE/MIN_ORDER/ALREADY_USED): `apps/web/lib/api/error-codes.ts`, generated from 001_rules.sql. API-level codes with HTTP statuses: Arch §4 Errors (D-030).

## Not in DB (Brief NEW items)
Teacher headline · reviews/ratings · restore requests · certificates · contact form messages.

## Routines and views the API calls (001_rules.sql §4–6) — call only inside `withAudit()` for writes
| Object | Signature → result | Used by | Raises / notes |
|---|---|---|---|
| `sp_publish_lesson` | `CALL (node, actor)` | content: `POST /nodes/:id/publish` (LESSON) | `NODE_NOT_FOUND`, `NO_DRAFT_TO_PUBLISH`, + revision/media checks (`MEDIA_NOT_READY` …). Draft → live, old live → SUPERSEDED, node title + status follow |
| `sp_soft_delete_node` | `CALL (node, actor)` | content: `DELETE /nodes/:id` | `NODE_NOT_FOUND`, `NODE_ALREADY_DELETED`; whole live subtree gets one `delete_batch_id` |
| `sp_restore_node` | `CALL (node, actor)` | admin restore | `NODE_NOT_DELETED`, `NOT_BATCH_ROOT`, `SORT_KEY_CONFLICT`, `PARENT_DELETED` (trigger); restores exact batch |
| `fn_can_access_node` | `(user|NULL, node)` → `OK` / `NODE_NOT_FOUND` / `NODE_NOT_VISIBLE` / `LOGIN_REQUIRED` / `NOT_ENROLLED` / `USER_NOT_ACTIVE` | `GET /nodes/:id`, `GET /media/:id/url`, quiz start | Teachers of the course + platform admins see drafts; free preview needs course PUBLISHED |
| `fn_course_progress` | `(user, course)` → DECIMAL(5,2) % of visible lessons COMPLETED | `/me/courses`, progress, T-09 | — |
| `fn_setting_num` | `(key, default)` → DECIMAL | triggers; API reads `platform_settings` directly | — |
| `fn_is_platform_admin`, `fn_uuid7` | helpers | triggers | API generates UUIDv7 itself or lets triggers fill ids |
| `v_node_visibility` | node + `is_visible` (node and all ancestors published, not deleted) | learning, outline | course status checked by caller |
| `v_course_catalog` | published, not deleted courses + admin name | `GET /courses` | — |
| `v_public_outline` | visible nodes of published courses, titles only | `GET /courses/:slug/outline` | join revision/media for kind + duration |
| `v_teacher_balances` | teacher earned / paid_out / balance | payouts, `/studio/earnings` | — |
| `v_ledger_balances`, `v_ledger_reconciliation` | per-account balances; 3 checks operational vs ledger | `/admin/ledger`, `ledger.reconcile` | columns must be equal |
| `v_payments_needing_review` | ON_HOLD, unrefunded DUPLICATE/REJECTED, `requires_review` | `/admin/payments?tab=review` | — |
| `v_stale_pending_payments` | INITIATED/PENDING > 15 min | `payments.reconcile` | — |
| `v_orders_to_expire` | PENDING past `expires_at`, except orders with an ON_HOLD payment (`010_bkash_payments.sql`) | `orders.expire` | expiry releases coupon (trigger) |
| `v_coupon_counter_drift` | counter ≠ actual redemptions | `ledger.reconcile` | should be empty |
| `v_possible_account_sharing` | user with > 5 IPs / 7 d on granted URLs | `/admin/monitoring/sharing` | — |
Trigger-written outbox events: `ORDER_PAID`, `REFUND_COMPLETED`, `PAYMENT_NEEDS_REVIEW`. The API writes `PAYMENT_REJECTED` (bKash). Setting `payment_methods` is written by `/admin/payment-methods`; no row = all off. Settings seed: `order_ttl_minutes` 60, `refund_window_days` 7, `gateway_min_amount` 10, `gateway_max_amount` 500000, `max_payment_attempts` 10, `max_login_failures` 5, `lockout_minutes` 15.
Session vars set by `withAudit`: `@app_actor_id/_role/_request_id/_ip/_user_agent/_action/_reason/_source`; purge job only: `@app_allow_log_purge = 1`.
Server: `time_zone +00:00`, `utf8mb4_unicode_ci` (D-032), `log_bin_trust_function_creators 1`. App DB user: SELECT/INSERT/UPDATE/DELETE/EXECUTE only (`tools/grants.sql`).
Backend-only tables: auth_sessions (family_id, token_hash, rotated_from_id, revoke_reason), verification_tokens (purpose EMAIL_VERIFY/PASSWORD_RESET/EMAIL_CHANGE/PHONE_VERIFY, token_hash, attempts/max_attempts, one live per user+purpose), auth_events (AuthEventType), outbox_events (PENDING/PUBLISHED/FAILED, available_at, dedupe_key), notification_logs (dedupe_key, status), payment_gateway_events (event_type, dedupe_key, signature_valid, processing_outcome), media_access_logs, attribution_touches (anonymous_id, utm_*, click ids, ip_hash), analytics_events (event_uid unique).
