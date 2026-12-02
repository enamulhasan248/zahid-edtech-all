"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppError = void 0;
exports.toErrorResponse = toErrorResponse;
const common_1 = require("@nestjs/common");
const db_1 = require("@shikhi/db");
const shared_1 = require("@shikhi/shared");
/** Error the API raises itself; status comes from the shared table (error-codes.md). */
class AppError extends Error {
    constructor(code, details, message) {
        super(message ?? code);
        this.code = code;
        this.details = details;
    }
    get status() {
        return (0, shared_1.httpStatusOf)(this.code);
    }
}
exports.AppError = AppError;
const NEST_STATUS_CODE = {
    400: 'VALIDATION_FAILED', // malformed JSON body
    401: 'UNAUTHORIZED',
    403: 'NOT_FOUND', // hidden areas never answer 403 (D-011)
    404: 'NOT_FOUND',
    413: 'VALIDATION_FAILED',
    429: 'RATE_LIMITED',
};
/** Any thrown value → status + body. DB SIGNAL codes keep their code (Arch §4 Errors). */
function toErrorResponse(e) {
    if (e instanceof AppError)
        return { status: e.status, body: { code: e.code, message: e.message, details: e.details }, unexpected: false };
    if (e instanceof common_1.HttpException) {
        const status = e.getStatus();
        const code = NEST_STATUS_CODE[status] ?? 'INTERNAL_ERROR';
        return { status: (0, shared_1.httpStatusOf)(code), body: { code, message: e.message }, unexpected: code === 'INTERNAL_ERROR' };
    }
    const p = (e ?? {});
    const cause = p.meta?.driverAdapterError?.cause;
    if (p.code === 'P2002' || cause?.code === 1062)
        return db('DUPLICATE', 'Already exists');
    if (cause?.code === 3819 || cause?.code === 1452)
        return db('INVALID_DATA', cause.originalMessage ?? 'Invalid data');
    const mapped = (0, db_1.mapDbError)(cause?.originalMessage ? { message: cause.originalMessage } : e);
    if (mapped && (0, shared_1.isErrorCode)(mapped.code)) {
        const status = (0, shared_1.httpStatusOf)(mapped.code);
        // Codes in the "500 (bug)" row: the API tried something the DB forbids.
        return { status, body: { code: mapped.code, message: mapped.message.replace(/`$/, '') }, unexpected: status >= 500 };
    }
    return { status: 500, body: { code: 'INTERNAL_ERROR', message: 'Unexpected error' }, unexpected: true };
}
const db = (code, message) => ({ status: (0, shared_1.httpStatusOf)(code), body: { code, message }, unexpected: false });
//# sourceMappingURL=errors.js.map