"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.withSystem = void 0;
exports.withAudit = withAudit;
exports.mapDbError = mapDbError;
async function withAudit(prisma, ctx, fn, opts = {}) {
    return prisma.$transaction(async (tx) => {
        await tx.$executeRaw `SET @app_actor_id = ${ctx.userId}, @app_actor_role = ${ctx.role ?? null},
        @app_request_id = ${ctx.requestId}, @app_ip = ${ctx.ip ?? null},
        @app_user_agent = ${ctx.userAgent ?? null}, @app_source = ${ctx.source},
        @app_action = ${opts.action ?? null}, @app_reason = ${opts.reason ?? null}`;
        try {
            return await fn(tx);
        }
        finally {
            await tx.$executeRaw `SET @app_actor_id = NULL, @app_actor_role = NULL, @app_request_id = NULL,
          @app_ip = NULL, @app_user_agent = NULL, @app_source = NULL, @app_action = NULL, @app_reason = NULL`;
        }
    }, { timeout: opts.timeoutMs ?? 10_000, isolationLevel: 'RepeatableRead' });
}
const withSystem = (prisma, job, fn) => withAudit(prisma, { userId: null, requestId: `${job}:${Date.now()}`, source: `job:${job}` }, fn);
exports.withSystem = withSystem;
// ---------------------------------------------------------------------------
// Error mapping: one place, one table.
// ---------------------------------------------------------------------------
const HTTP = {
    ALREADY_ENROLLED: 409, OWN_COURSE: 409, COUPON_EXHAUSTED: 409, COUPON_ALREADY_USED: 409,
    PRICE_MISMATCH: 409, TOTAL_MISMATCH: 409, SLUG_TAKEN: 409, SORT_KEY_CONFLICT: 409,
    COURSE_NOT_PURCHASABLE: 422, COUPON_NOT_FOUND: 404, COUPON_EXPIRED: 422, COUPON_INACTIVE: 422,
    COUPON_NOT_FOR_COURSE: 422, COUPON_MIN_ORDER: 422, EMAIL_NOT_VERIFIED: 403, USER_NOT_ACTIVE: 403,
    GRANT_FORBIDDEN: 403, COUPON_FORBIDDEN: 403, PAYOUT_FORBIDDEN: 403, QUIZ_ACCESS_DENIED: 403,
    REFUND_WINDOW_CLOSED: 422, REFUND_EXCEEDS_PAID: 422, PAYOUT_EXCEEDS_BALANCE: 422,
    MEDIA_NOT_READY: 422, MEDIA_IN_USE: 409, LAST_PLATFORM_ADMIN: 409, CANNOT_REMOVE_COURSE_ADMIN: 409,
    COURSE_HAS_ACTIVE_ENROLLMENTS: 409,
};
function mapDbError(e) {
    const err = e;
    const msg = err?.meta?.message ?? err?.message ?? '';
    const m = /([A-Z][A-Z0-9_]{2,}): (.+)$/m.exec(msg);
    if (m)
        return { status: HTTP[m[1]] ?? 422, code: m[1], message: m[2] };
    if (/Duplicate entry/.test(msg))
        return { status: 409, code: 'DUPLICATE', message: 'Already exists' };
    if (/Check constraint '([^']+)' is violated/.test(msg)) {
        return { status: 422, code: 'INVALID_DATA', message: RegExp.$1 };
    }
    return null;
}
