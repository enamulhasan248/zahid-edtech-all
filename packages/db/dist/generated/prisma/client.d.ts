import * as runtime from "@prisma/client/runtime/client";
import * as $Class from "./internal/class.ts";
import * as Prisma from "./internal/prismaNamespace.ts";
export * as $Enums from './enums.ts';
export * from "./enums.ts";
/**
 * ## Prisma Client
 *
 * Type-safe database client for TypeScript
 * @example
 * ```
 * const prisma = new PrismaClient({
 *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
 * })
 * // Fetch zero or more Users
 * const users = await prisma.user.findMany()
 * ```
 *
 * Read more in our [docs](https://pris.ly/d/client).
 */
export declare const PrismaClient: $Class.PrismaClientConstructor;
export type PrismaClient<LogOpts extends Prisma.LogLevel = never, OmitOpts extends Prisma.PrismaClientOptions["omit"] = Prisma.PrismaClientOptions["omit"], ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = $Class.PrismaClient<LogOpts, OmitOpts, ExtArgs>;
export { Prisma };
/**
 * Model User
 * One table for every role. Never hard-deleted (trigger). To erase personal
 * data set status = DEACTIVATED and overwrite email / phone / names.
 */
export type User = Prisma.UserModel;
/**
 * Model AuthSession
 * One row per refresh token. Rotation keeps the family; presenting a rotated
 * token again revokes the whole family (token theft).
 */
export type AuthSession = Prisma.AuthSessionModel;
/**
 * Model VerificationToken
 * Email links now, SMS OTPs later (X-11). Hash only.
 */
export type VerificationToken = Prisma.VerificationTokenModel;
/**
 * Model AttributionTouch
 *
 */
export type AttributionTouch = Prisma.AttributionTouchModel;
/**
 * Model PlatformSetting
 * Seeded keys: order_ttl_minutes, refund_window_days, gateway_min_amount,
 * gateway_max_amount, max_login_failures, lockout_minutes.
 */
export type PlatformSetting = Prisma.PlatformSettingModel;
/**
 * Model Course
 *
 */
export type Course = Prisma.CourseModel;
/**
 * Model CourseSlugRedirect
 *
 */
export type CourseSlugRedirect = Prisma.CourseSlugRedirectModel;
/**
 * Model CourseTeacher
 * Who teaches which course (CA-01). Rows are never deleted: removal sets
 * status = REMOVED, re-adding flips it back. The course admin always has an
 * ACTIVE row (inserted by trigger on course create / admin change).
 */
export type CourseTeacher = Prisma.CourseTeacherModel;
/**
 * Model ContentNode
 * The whole course outline in one table (spec §4).
 * CHAPTER    → root only
 * SECTION    → under CHAPTER
 * SUBSECTION → under SECTION
 * LESSON/QUIZ → under CHAPTER, SECTION or SUBSECTION (never root, never a leaf parent)
 * Levels strictly descend, so a cycle is impossible.
 */
export type ContentNode = Prisma.ContentNodeModel;
/**
 * Model ContentRevision
 * Draft / live versions of a LESSON body (T-06). At most one DRAFT and one
 * PUBLISHED per lesson. PUBLISHED and SUPERSEDED rows are immutable; the only
 * allowed change is PUBLISHED → SUPERSEDED. Published history = CA-04 history.
 */
export type ContentRevision = Prisma.ContentRevisionModel;
/**
 * Model ContentRevisionAttachment
 * "Other files" (T-04): downloadable attachments of a lesson revision.
 * Copied to the new draft by the app when a draft is started.
 */
export type ContentRevisionAttachment = Prisma.ContentRevisionAttachmentModel;
/**
 * Model MediaAsset
 * Every uploaded file / streamed video. Private by default (X-03); only
 * images may be PUBLIC (thumbnails, avatars) — CHECK.
 */
export type MediaAsset = Prisma.MediaAssetModel;
/**
 * Model Quiz
 * Settings of a QUIZ node (1:1). Publishing the QUIZ node checks that every
 * live question is well-formed (trigger).
 */
export type Quiz = Prisma.QuizModel;
/**
 * Model QuizQuestion
 *
 */
export type QuizQuestion = Prisma.QuizQuestionModel;
/**
 * Model QuizOption
 *
 */
export type QuizOption = Prisma.QuizOptionModel;
/**
 * Model QuizAttempt
 * One row per attempt with a frozen copy of the questions, so later edits
 * never change a past score. Submitted attempts are final (trigger).
 */
export type QuizAttempt = Prisma.QuizAttemptModel;
/**
 * Model QuizAttemptAnswer
 *
 */
export type QuizAttemptAnswer = Prisma.QuizAttemptAnswerModel;
/**
 * Model Enrollment
 * One row per student per course, ever. Re-purchase after a refund
 * reactivates the same row; the audit log keeps every state change.
 * expires_at stays NULL (lifetime access, decision #1).
 */
export type Enrollment = Prisma.EnrollmentModel;
/**
 * Model LessonProgress
 * Per student per lesson. Composite FK keeps node and course consistent.
 */
export type LessonProgress = Prisma.LessonProgressModel;
/**
 * Model Coupon
 * CA-03 (course coupons, by the course admin) and A-06 (any coupon, by the
 * platform admin). course_id NULL = platform-wide (platform admin only).
 */
export type Coupon = Prisma.CouponModel;
/**
 * Model CouponRedemption
 * One per order that used a coupon. Created by trigger with the order.
 */
export type CouponRedemption = Prisma.CouponRedemptionModel;
/**
 * Model OrderNumberCounter
 * Per-year counter for human-readable order numbers (ORD-2026-000123).
 */
export type OrderNumberCounter = Prisma.OrderNumberCounterModel;
/**
 * Model Order
 * One course per order. Prices are snapshots; the trigger recomputes them
 * from the course and coupon, so a client can't send its own price.
 */
export type Order = Prisma.OrderModel;
/**
 * Model Payment
 * One row per SSLCommerz attempt (X-01): every attempt is kept, including
 * failed / pending ones. Card numbers are never stored.
 */
export type Payment = Prisma.PaymentModel;
/**
 * Model Refund
 * A-06. Gateway refunds go through SSLCommerz' refund API; MANUAL refunds are
 * paid outside (bKash, bank) and recorded here.
 */
export type Refund = Prisma.RefundModel;
/**
 * Model CourseRevenueShare
 * Rate per teacher per course with history. Half-open periods
 * [effective_from, effective_to). No overlap per teacher, total ≤ 100 %.
 */
export type CourseRevenueShare = Prisma.CourseRevenueShareModel;
/**
 * Model TeacherEarning
 * Immutable earnings ledger per teacher. SALE rows are written by trigger when
 * an order becomes PAID, REVERSAL rows when a refund completes. Corrections
 * are ADJUSTMENT rows (manual, with a note).
 */
export type TeacherEarning = Prisma.TeacherEarningModel;
/**
 * Model TeacherPayout
 * Manual payouts recorded by the platform admin. A payout can't exceed the
 * teacher's balance (trigger). Cancelling posts a reversing ledger entry.
 */
export type TeacherPayout = Prisma.TeacherPayoutModel;
/**
 * Model TransactionLog
 * Financial transaction log: an append-only, balanced journal. Each row moves
 * `amount` from credit_account to debit_account, so every row balances by
 * construction and account balances are plain sums. Written only by triggers
 * on payments, refunds, teacher_earnings and teacher_payouts. txn_ref makes
 * every posting idempotent.
 */
export type TransactionLog = Prisma.TransactionLogModel;
/**
 * Model AnalyticsEvent
 * Raw first-party events. Names: page_view, page_leave (engaged_ms),
 * course_view, signup, checkout_started, payment_redirect, lesson_open,
 * video_progress, quiz_submit, search …
 */
export type AnalyticsEvent = Prisma.AnalyticsEventModel;
/**
 * Model SearchLog
 * Analytics #12: every catalog search, including zero-result ones.
 */
export type SearchLog = Prisma.SearchLogModel;
/**
 * Model AdSpend
 * Analytics #5: daily ad spend typed in by the admin. campaign '' = whole
 * channel (NOT NULL so the unique key works).
 */
export type AdSpend = Prisma.AdSpendModel;
/**
 * Model AnalyticsDailySource
 * Daily rollup per traffic source (Dhaka calendar day). Upserted by a job.
 */
export type AnalyticsDailySource = Prisma.AnalyticsDailySourceModel;
/**
 * Model AnalyticsDailyCourse
 * Daily rollup per course.
 */
export type AnalyticsDailyCourse = Prisma.AnalyticsDailyCourseModel;
/**
 * Model NotificationLog
 *
 */
export type NotificationLog = Prisma.NotificationLogModel;
/**
 * Model NotificationSuppression
 *
 */
export type NotificationSuppression = Prisma.NotificationSuppressionModel;
/**
 * Model OutboxEvent
 * Transactional outbox: side effects written in the same DB transaction as
 * the change, published to BullMQ by a poller. Survives Redis outages.
 */
export type OutboxEvent = Prisma.OutboxEventModel;
/**
 * Model AuditLog
 * Row-level audit of every INSERT / UPDATE / DELETE on critical tables,
 * written by DB triggers (002_audit_triggers.sql), so nothing that touches the
 * DB — API, job, migration or a human in a SQL console — escapes it.
 * The app identifies itself through session variables (see README).
 */
export type AuditLog = Prisma.AuditLogModel;
/**
 * Model AuthEvent
 *
 */
export type AuthEvent = Prisma.AuthEventModel;
/**
 * Model PaymentGatewayEvent
 * Raw SSLCommerz traffic, stored BEFORE processing. Only the processing
 * columns may change afterwards (trigger).
 */
export type PaymentGatewayEvent = Prisma.PaymentGatewayEventModel;
/**
 * Model MediaAccessLog
 * X-03: every signed URL issued or refused.
 */
export type MediaAccessLog = Prisma.MediaAccessLogModel;
/**
 * Model CourseReview
 * Student course reviews (Brief Q3). One per student per course; only students with an
 * ACTIVE enrollment may write one (API check). Admins hide abusive ones (moderation, audited).
 */
export type CourseReview = Prisma.CourseReviewModel;
/**
 * Model NodeRestoreRequest
 * Teacher asks the platform admin to restore a deleted batch (Brief Q13, W2-13 / W3-07).
 */
export type NodeRestoreRequest = Prisma.NodeRestoreRequestModel;
/**
 * Model ContactMessage
 * Public contact form (Brief Q12, W1-28). Read and closed by the platform admin.
 */
export type ContactMessage = Prisma.ContactMessageModel;
