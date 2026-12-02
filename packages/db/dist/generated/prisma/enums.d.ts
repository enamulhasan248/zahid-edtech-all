export declare const UserRole: {
    readonly STUDENT: "STUDENT";
    readonly TEACHER: "TEACHER";
    readonly PLATFORM_ADMIN: "PLATFORM_ADMIN";
};
export type UserRole = (typeof UserRole)[keyof typeof UserRole];
export declare const UserStatus: {
    readonly ACTIVE: "ACTIVE";
    readonly SUSPENDED: "SUSPENDED";
    readonly DEACTIVATED: "DEACTIVATED";
};
export type UserStatus = (typeof UserStatus)[keyof typeof UserStatus];
export declare const Locale: {
    readonly en: "en";
    readonly bn: "bn";
};
export type Locale = (typeof Locale)[keyof typeof Locale];
export declare const SessionRevokeReason: {
    readonly LOGOUT: "LOGOUT";
    readonly ROTATED: "ROTATED";
    readonly REUSE_DETECTED: "REUSE_DETECTED";
    readonly PASSWORD_CHANGED: "PASSWORD_CHANGED";
    readonly USER_SUSPENDED: "USER_SUSPENDED";
    readonly ADMIN_REVOKED: "ADMIN_REVOKED";
};
export type SessionRevokeReason = (typeof SessionRevokeReason)[keyof typeof SessionRevokeReason];
export declare const TokenPurpose: {
    readonly EMAIL_VERIFY: "EMAIL_VERIFY";
    readonly PASSWORD_RESET: "PASSWORD_RESET";
    readonly EMAIL_CHANGE: "EMAIL_CHANGE";
    readonly PHONE_VERIFY: "PHONE_VERIFY";
};
export type TokenPurpose = (typeof TokenPurpose)[keyof typeof TokenPurpose];
export declare const MessageChannel: {
    readonly EMAIL: "EMAIL";
    readonly SMS: "SMS";
};
export type MessageChannel = (typeof MessageChannel)[keyof typeof MessageChannel];
export declare const MarketingChannel: {
    readonly DIRECT: "DIRECT";
    readonly ORGANIC_SEARCH: "ORGANIC_SEARCH";
    readonly FACEBOOK: "FACEBOOK";
    readonly INSTAGRAM: "INSTAGRAM";
    readonly YOUTUBE: "YOUTUBE";
    readonly TIKTOK: "TIKTOK";
    readonly LINKEDIN: "LINKEDIN";
    readonly GOOGLE_ADS: "GOOGLE_ADS";
    readonly EMAIL: "EMAIL";
    readonly REFERRAL: "REFERRAL";
    readonly OTHER: "OTHER";
};
export type MarketingChannel = (typeof MarketingChannel)[keyof typeof MarketingChannel];
export declare const CourseStatus: {
    readonly DRAFT: "DRAFT";
    readonly PUBLISHED: "PUBLISHED";
    readonly UNPUBLISHED: "UNPUBLISHED";
};
export type CourseStatus = (typeof CourseStatus)[keyof typeof CourseStatus];
export declare const CourseTeacherStatus: {
    readonly ACTIVE: "ACTIVE";
    readonly REMOVED: "REMOVED";
};
export type CourseTeacherStatus = (typeof CourseTeacherStatus)[keyof typeof CourseTeacherStatus];
export declare const NodeType: {
    readonly CHAPTER: "CHAPTER";
    readonly SECTION: "SECTION";
    readonly SUBSECTION: "SUBSECTION";
    readonly LESSON: "LESSON";
    readonly QUIZ: "QUIZ";
};
export type NodeType = (typeof NodeType)[keyof typeof NodeType];
export declare const NodeStatus: {
    readonly DRAFT: "DRAFT";
    readonly PUBLISHED: "PUBLISHED";
    readonly UNPUBLISHED: "UNPUBLISHED";
};
export type NodeStatus = (typeof NodeStatus)[keyof typeof NodeStatus];
export declare const RevisionStatus: {
    readonly DRAFT: "DRAFT";
    readonly PUBLISHED: "PUBLISHED";
    readonly SUPERSEDED: "SUPERSEDED";
};
export type RevisionStatus = (typeof RevisionStatus)[keyof typeof RevisionStatus];
export declare const ContentKind: {
    readonly TEXT: "TEXT";
    readonly PDF: "PDF";
    readonly VIDEO: "VIDEO";
    readonly IMAGE: "IMAGE";
    readonly FILE: "FILE";
};
export type ContentKind = (typeof ContentKind)[keyof typeof ContentKind];
export declare const MediaKind: {
    readonly VIDEO: "VIDEO";
    readonly PDF: "PDF";
    readonly IMAGE: "IMAGE";
    readonly FILE: "FILE";
};
export type MediaKind = (typeof MediaKind)[keyof typeof MediaKind];
export declare const MediaProvider: {
    readonly S3: "S3";
    readonly CLOUDFLARE_STREAM: "CLOUDFLARE_STREAM";
    readonly BUNNY_STREAM: "BUNNY_STREAM";
};
export type MediaProvider = (typeof MediaProvider)[keyof typeof MediaProvider];
export declare const MediaStatus: {
    readonly PENDING_UPLOAD: "PENDING_UPLOAD";
    readonly PROCESSING: "PROCESSING";
    readonly READY: "READY";
    readonly FAILED: "FAILED";
    readonly DELETED: "DELETED";
};
export type MediaStatus = (typeof MediaStatus)[keyof typeof MediaStatus];
export declare const MediaVisibility: {
    readonly PRIVATE: "PRIVATE";
    readonly PUBLIC: "PUBLIC";
};
export type MediaVisibility = (typeof MediaVisibility)[keyof typeof MediaVisibility];
export declare const QuestionType: {
    readonly SINGLE_CHOICE: "SINGLE_CHOICE";
    readonly MULTIPLE_CHOICE: "MULTIPLE_CHOICE";
    readonly TRUE_FALSE: "TRUE_FALSE";
};
export type QuestionType = (typeof QuestionType)[keyof typeof QuestionType];
export declare const AttemptStatus: {
    readonly IN_PROGRESS: "IN_PROGRESS";
    readonly SUBMITTED: "SUBMITTED";
    readonly ABANDONED: "ABANDONED";
};
export type AttemptStatus = (typeof AttemptStatus)[keyof typeof AttemptStatus];
export declare const EnrollmentStatus: {
    readonly ACTIVE: "ACTIVE";
    readonly REVOKED: "REVOKED";
};
export type EnrollmentStatus = (typeof EnrollmentStatus)[keyof typeof EnrollmentStatus];
export declare const EnrollmentSource: {
    readonly PURCHASE: "PURCHASE";
    readonly MANUAL_GRANT: "MANUAL_GRANT";
    readonly FREE: "FREE";
};
export type EnrollmentSource = (typeof EnrollmentSource)[keyof typeof EnrollmentSource];
export declare const ProgressStatus: {
    readonly IN_PROGRESS: "IN_PROGRESS";
    readonly COMPLETED: "COMPLETED";
};
export type ProgressStatus = (typeof ProgressStatus)[keyof typeof ProgressStatus];
export declare const DiscountType: {
    readonly PERCENT: "PERCENT";
    readonly FIXED: "FIXED";
};
export type DiscountType = (typeof DiscountType)[keyof typeof DiscountType];
export declare const RedemptionStatus: {
    readonly RESERVED: "RESERVED";
    readonly REDEEMED: "REDEEMED";
    readonly RELEASED: "RELEASED";
};
export type RedemptionStatus = (typeof RedemptionStatus)[keyof typeof RedemptionStatus];
export declare const OrderStatus: {
    readonly PENDING: "PENDING";
    readonly PAID: "PAID";
    readonly CANCELLED: "CANCELLED";
    readonly EXPIRED: "EXPIRED";
    readonly PARTIALLY_REFUNDED: "PARTIALLY_REFUNDED";
    readonly REFUNDED: "REFUNDED";
};
export type OrderStatus = (typeof OrderStatus)[keyof typeof OrderStatus];
export declare const PaymentStatus: {
    readonly INITIATED: "INITIATED";
    readonly PENDING: "PENDING";
    readonly VALIDATED: "VALIDATED";
    readonly FAILED: "FAILED";
    readonly CANCELLED: "CANCELLED";
    readonly EXPIRED: "EXPIRED";
    readonly ON_HOLD: "ON_HOLD";
    readonly DUPLICATE: "DUPLICATE";
    readonly REJECTED: "REJECTED";
};
export type PaymentStatus = (typeof PaymentStatus)[keyof typeof PaymentStatus];
export declare const RefundStatus: {
    readonly REQUESTED: "REQUESTED";
    readonly PROCESSING: "PROCESSING";
    readonly COMPLETED: "COMPLETED";
    readonly FAILED: "FAILED";
    readonly CANCELLED: "CANCELLED";
};
export type RefundStatus = (typeof RefundStatus)[keyof typeof RefundStatus];
export declare const RefundMethod: {
    readonly GATEWAY: "GATEWAY";
    readonly MANUAL: "MANUAL";
};
export type RefundMethod = (typeof RefundMethod)[keyof typeof RefundMethod];
export declare const EarningType: {
    readonly SALE: "SALE";
    readonly REVERSAL: "REVERSAL";
    readonly ADJUSTMENT: "ADJUSTMENT";
};
export type EarningType = (typeof EarningType)[keyof typeof EarningType];
export declare const PayoutStatus: {
    readonly PAID: "PAID";
    readonly CANCELLED: "CANCELLED";
};
export type PayoutStatus = (typeof PayoutStatus)[keyof typeof PayoutStatus];
export declare const PayoutMethod: {
    readonly BANK_TRANSFER: "BANK_TRANSFER";
    readonly BKASH: "BKASH";
    readonly NAGAD: "NAGAD";
    readonly ROCKET: "ROCKET";
    readonly CASH: "CASH";
    readonly OTHER: "OTHER";
};
export type PayoutMethod = (typeof PayoutMethod)[keyof typeof PayoutMethod];
export declare const LedgerAccount: {
    readonly GATEWAY_RECEIVABLE: "GATEWAY_RECEIVABLE";
    readonly CASH: "CASH";
    readonly SALES_REVENUE: "SALES_REVENUE";
    readonly GATEWAY_FEE_EXPENSE: "GATEWAY_FEE_EXPENSE";
    readonly CUSTOMER_CREDIT: "CUSTOMER_CREDIT";
    readonly TEACHER_SHARE_EXPENSE: "TEACHER_SHARE_EXPENSE";
    readonly TEACHER_PAYABLE: "TEACHER_PAYABLE";
};
export type LedgerAccount = (typeof LedgerAccount)[keyof typeof LedgerAccount];
export declare const TxnType: {
    readonly PAYMENT_CAPTURED: "PAYMENT_CAPTURED";
    readonly GATEWAY_FEE: "GATEWAY_FEE";
    readonly UNAPPLIED_PAYMENT_CAPTURED: "UNAPPLIED_PAYMENT_CAPTURED";
    readonly REFUND_ISSUED: "REFUND_ISSUED";
    readonly UNAPPLIED_PAYMENT_REFUNDED: "UNAPPLIED_PAYMENT_REFUNDED";
    readonly TEACHER_EARNING: "TEACHER_EARNING";
    readonly TEACHER_EARNING_REVERSAL: "TEACHER_EARNING_REVERSAL";
    readonly TEACHER_ADJUSTMENT: "TEACHER_ADJUSTMENT";
    readonly TEACHER_PAYOUT: "TEACHER_PAYOUT";
    readonly TEACHER_PAYOUT_CANCELLED: "TEACHER_PAYOUT_CANCELLED";
};
export type TxnType = (typeof TxnType)[keyof typeof TxnType];
export declare const NotificationStatus: {
    readonly QUEUED: "QUEUED";
    readonly SENT: "SENT";
    readonly DELIVERED: "DELIVERED";
    readonly BOUNCED: "BOUNCED";
    readonly COMPLAINED: "COMPLAINED";
    readonly FAILED: "FAILED";
    readonly SUPPRESSED: "SUPPRESSED";
};
export type NotificationStatus = (typeof NotificationStatus)[keyof typeof NotificationStatus];
export declare const OutboxStatus: {
    readonly PENDING: "PENDING";
    readonly PUBLISHED: "PUBLISHED";
    readonly FAILED: "FAILED";
};
export type OutboxStatus = (typeof OutboxStatus)[keyof typeof OutboxStatus];
export declare const AuditOperation: {
    readonly INSERT: "INSERT";
    readonly UPDATE: "UPDATE";
    readonly DELETE: "DELETE";
    readonly SOFT_DELETE: "SOFT_DELETE";
    readonly RESTORE: "RESTORE";
};
export type AuditOperation = (typeof AuditOperation)[keyof typeof AuditOperation];
export declare const ActorType: {
    readonly USER: "USER";
    readonly SYSTEM: "SYSTEM";
    readonly DB_DIRECT: "DB_DIRECT";
};
export type ActorType = (typeof ActorType)[keyof typeof ActorType];
export declare const AuthEventType: {
    readonly SIGNUP: "SIGNUP";
    readonly LOGIN_SUCCESS: "LOGIN_SUCCESS";
    readonly LOGIN_FAILED: "LOGIN_FAILED";
    readonly LOCKED_OUT: "LOCKED_OUT";
    readonly LOGOUT: "LOGOUT";
    readonly TOKEN_REFRESHED: "TOKEN_REFRESHED";
    readonly TOKEN_REUSE_DETECTED: "TOKEN_REUSE_DETECTED";
    readonly PASSWORD_RESET_REQUESTED: "PASSWORD_RESET_REQUESTED";
    readonly PASSWORD_RESET_COMPLETED: "PASSWORD_RESET_COMPLETED";
    readonly PASSWORD_CHANGED: "PASSWORD_CHANGED";
    readonly EMAIL_VERIFICATION_SENT: "EMAIL_VERIFICATION_SENT";
    readonly EMAIL_VERIFIED: "EMAIL_VERIFIED";
    readonly EMAIL_CHANGED: "EMAIL_CHANGED";
    readonly OTP_SENT: "OTP_SENT";
    readonly OTP_FAILED: "OTP_FAILED";
};
export type AuthEventType = (typeof AuthEventType)[keyof typeof AuthEventType];
export declare const GatewayEventType: {
    readonly INIT_REQUEST: "INIT_REQUEST";
    readonly INIT_RESPONSE: "INIT_RESPONSE";
    readonly SUCCESS_REDIRECT: "SUCCESS_REDIRECT";
    readonly FAIL_REDIRECT: "FAIL_REDIRECT";
    readonly CANCEL_REDIRECT: "CANCEL_REDIRECT";
    readonly IPN: "IPN";
    readonly VALIDATION_REQUEST: "VALIDATION_REQUEST";
    readonly VALIDATION_RESPONSE: "VALIDATION_RESPONSE";
    readonly TRANSACTION_QUERY: "TRANSACTION_QUERY";
    readonly REFUND_REQUEST: "REFUND_REQUEST";
    readonly REFUND_RESPONSE: "REFUND_RESPONSE";
    readonly REFUND_QUERY: "REFUND_QUERY";
};
export type GatewayEventType = (typeof GatewayEventType)[keyof typeof GatewayEventType];
export declare const GatewayProcessOutcome: {
    readonly PENDING: "PENDING";
    readonly PROCESSED: "PROCESSED";
    readonly IGNORED_DUPLICATE: "IGNORED_DUPLICATE";
    readonly REJECTED_SIGNATURE: "REJECTED_SIGNATURE";
    readonly REJECTED_AMOUNT: "REJECTED_AMOUNT";
    readonly ERROR: "ERROR";
};
export type GatewayProcessOutcome = (typeof GatewayProcessOutcome)[keyof typeof GatewayProcessOutcome];
export declare const ReviewStatus: {
    readonly VISIBLE: "VISIBLE";
    readonly HIDDEN: "HIDDEN";
};
export type ReviewStatus = (typeof ReviewStatus)[keyof typeof ReviewStatus];
export declare const RestoreRequestStatus: {
    readonly REQUESTED: "REQUESTED";
    readonly RESTORED: "RESTORED";
    readonly DECLINED: "DECLINED";
};
export type RestoreRequestStatus = (typeof RestoreRequestStatus)[keyof typeof RestoreRequestStatus];
export declare const ContactStatus: {
    readonly NEW: "NEW";
    readonly HANDLED: "HANDLED";
};
export type ContactStatus = (typeof ContactStatus)[keyof typeof ContactStatus];
