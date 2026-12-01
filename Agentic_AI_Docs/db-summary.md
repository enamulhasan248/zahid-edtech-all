# DB summary for frontend types — full: `prisma/schema.prisma`, DB doc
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
| RefundStatus / Method | REQUESTED, PROCESSING, COMPLETED, FAILED, CANCELLED / GATEWAY, MANUAL |
| EarningType / PayoutStatus | SALE, REVERSAL, ADJUSTMENT / PAID, CANCELLED |
| PayoutMethod | BANK_TRANSFER, BKASH, NAGAD, ROCKET, CASH, OTHER |
| AuditOperation / ActorType | INSERT, UPDATE, DELETE, SOFT_DELETE, RESTORE / USER, SYSTEM, DB_DIRECT |

## Core entities (FE-relevant fields)
| Entity | Key fields | Relations |
|---|---|---|
| User | email, emailVerifiedAt, fullName, role, status, statusReason, preferredLocale, bio, avatarMediaId, mustChangePassword, tempPasswordExpiresAt, lockedUntil, lastLoginAt, signupTouchId | courses (admin), teaching, enrollments, orders |
| Course | slug, title, subtitle, overview (Tiptap JSON), language, thumbnailMediaId, price, currency, status, courseAdminId, publishedAt, deletedAt, lockVersion | teachers, nodes, coupons, orders, enrollments |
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
| Payment | tranId, amount, status, cardType/Brand, riskLevel, failureReason, requiresReview, reviewNote, initiatedAt, validatedAt, failedAt | order, refunds |
| Refund | amount, method, status, reason, revokeAccess, overrideWindow, overrideReason, externalReference, requestedAt, completedAt | order, payment |
| CourseRevenueShare | courseId, teacherId, sharePercent, effectiveFrom, effectiveTo | — |
| TeacherEarning / TeacherPayout | entryType, baseAmount, sharePercent, amount / amount, status, method, reference, paidAt | teacher |
| AdSpend | spendDate, channel, campaign, amount, note | — |
| SearchLog | query, resultCount, locale | — |
| AuditLog | occurredAt, tableName, rowId, operation, appAction, courseId, targetUserId, changedColumns, oldValues, newValues, actorType, actorUserId, source | (no FK) |
| PlatformSetting | key, value (JSON), description | — |
Also (BE-mostly): AuthSession, VerificationToken, AttributionTouch, AnalyticsEvent, AnalyticsDaily{Source,Course}, Notification{Log,Suppression}, OutboxEvent, AuthEvent, PaymentGatewayEvent, MediaAccessLog, TransactionLog, OrderNumberCounter.

## Tree rules (UI must mirror)
CHAPTER at root → SECTION in chapter → SUBSECTION in section; LESSON/QUIZ under any of the three; depth ≤ 3. One DRAFT + one PUBLISHED revision per lesson. Delete = subtree batch; restore = exact batch.

## DB error codes the UI must translate (DB doc "Edge cases")
EMAIL_NOT_VERIFIED, ALREADY_ENROLLED, OWN_COURSE, COURSE_NOT_PURCHASABLE, PRICE_MISMATCH, TOTAL_MISMATCH, PRICE_BELOW_GATEWAY_MIN, ORDER_TOTAL_BELOW_GATEWAY_MIN, COUPON_EXHAUSTED, COUPON_IN_USE, COUPON_FORBIDDEN, ORDER_EXPIRED, PURCHASE_NOT_PAID, PAYMENT_AMOUNT_MISMATCH, REFUND_EXCEEDS_PAID, REFUND_WINDOW_CLOSED, REFUND_REF_REQUIRED, MEDIA_NOT_READY, MEDIA_KIND_MISMATCH, MEDIA_FROM_OTHER_COURSE, MEDIA_IN_USE, QUIZ_INVALID, QUIZ_ATTEMPTS_EXHAUSTED, ATTEMPT_FINAL, NOT_ENROLLED, NODE_DELETED, PARENT_DELETED, NOT_BATCH_ROOT, SORT_KEY_CONFLICT, COURSE_HAS_NO_PUBLISHED_LESSONS, COURSE_HAS_ACTIVE_ENROLLMENTS, TEACHER_ROLE_REQUIRED, INVALID_COURSE_ADMIN, LAST_PLATFORM_ADMIN, USER_HAS_TEACHING_ASSIGNMENTS, TOKEN_LOCKED, PAYOUT_EXCEEDS_BALANCE, STALE_WRITE (API). Full list (≈140 DB + API codes, incl. COUPON_NOT_FOUND/EXPIRED/INACTIVE/NOT_STARTED/NOT_FOR_COURSE/MIN_ORDER/ALREADY_USED): `apps/web/lib/api/error-codes.ts`, generated from 001_rules.sql. Its API-level codes (INVALID_CREDENTIALS, ACCOUNT_LOCKED, EMAIL_TAKEN …) are a FE proposal the backend must adopt.

## Not in DB (Brief NEW items)
Teacher headline · reviews/ratings · restore requests · certificates · contact form messages.
