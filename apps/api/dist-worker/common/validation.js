"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validationPipe = void 0;
exports.fieldErrors = fieldErrors;
const common_1 = require("@nestjs/common");
const errors_1 = require("./errors");
// class-validator constraint → field code the web translates (error-codes.md, VALIDATION_FAILED details).
const FIELD_CODE = {
    isDefined: 'REQUIRED',
    isNotEmpty: 'REQUIRED',
    minLength: 'TOO_SHORT',
    maxLength: 'TOO_LONG',
    arrayMinSize: 'TOO_SHORT',
    arrayMaxSize: 'TOO_LONG',
    whitelistValidation: 'NOT_ALLOWED',
};
function fieldErrors(errors, prefix = '') {
    const out = {};
    for (const e of errors) {
        const path = prefix ? `${prefix}.${e.property}` : e.property;
        const names = Object.keys(e.constraints ?? {});
        if (names.length) {
            // A custom validator may name its own code via the `context.code` option.
            const custom = Object.values(e.contexts ?? {}).find((c) => typeof c?.code === 'string')?.code;
            const missing = e.value === undefined || e.value === null || e.value === '';
            out[path] = names.includes('whitelistValidation')
                ? 'NOT_ALLOWED'
                : missing && !names.includes('isOptional')
                    ? 'REQUIRED'
                    : (custom ?? FIELD_CODE[names.find((n) => FIELD_CODE[n]) ?? ''] ?? 'INVALID');
        }
        Object.assign(out, fieldErrors(e.children ?? [], path));
    }
    return out;
}
/** Pipeline step 6: whitelist + forbid unknown fields, so a client can't send status or totals. */
exports.validationPipe = new common_1.ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
    exceptionFactory: (errors) => new errors_1.AppError('VALIDATION_FAILED', { fields: fieldErrors(errors) }),
});
//# sourceMappingURL=validation.js.map