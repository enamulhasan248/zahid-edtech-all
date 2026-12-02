"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AllExceptionsFilter = void 0;
const common_1 = require("@nestjs/common");
const errors_1 = require("./errors");
const observability_1 = require("./observability");
/** Pipeline step 8: one JSON shape `{ code, message, details, requestId }` for every error. */
let AllExceptionsFilter = class AllExceptionsFilter {
    constructor() {
        this.log = new common_1.Logger('Errors');
    }
    catch(e, host) {
        const http = host.switchToHttp();
        const req = http.getRequest();
        const res = http.getResponse();
        const { status, body, unexpected } = (0, errors_1.toErrorResponse)(e);
        // Unexpected errors: logged with the stack and sent to Sentry; never request bodies (may hold secrets).
        if (unexpected) {
            this.log.error(`${req.method} ${req.path} ${body.code} [${req.requestId}]`, e?.stack);
            (0, observability_1.reportError)(e, { requestId: req.requestId, userId: req.user?.id, route: req.route?.path ?? req.path, code: body.code });
        }
        res.status(status).json({ ...body, requestId: req.requestId });
    }
};
exports.AllExceptionsFilter = AllExceptionsFilter;
exports.AllExceptionsFilter = AllExceptionsFilter = __decorate([
    (0, common_1.Catch)()
], AllExceptionsFilter);
//# sourceMappingURL=exception.filter.js.map