"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Ctx = void 0;
exports.ctxOf = ctxOf;
const common_1 = require("@nestjs/common");
function ctxOf(req) {
    return {
        userId: req.user?.id ?? null,
        role: req.user?.role ?? null,
        requestId: req.requestId,
        ip: req.ip ?? null,
        userAgent: req.get('user-agent')?.slice(0, 512) ?? null,
        source: 'api',
        locale: req.locale,
        user: req.user,
    };
}
/** `@Ctx() ctx: RequestCtx` in a controller; pass it to the service. */
exports.Ctx = (0, common_1.createParamDecorator)((_, c) => ctxOf(c.switchToHttp().getRequest()));
//# sourceMappingURL=request-context.js.map