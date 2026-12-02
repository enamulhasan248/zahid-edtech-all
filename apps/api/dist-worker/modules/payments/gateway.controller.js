"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.GatewayController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const throttler_1 = require("@nestjs/throttler");
const decorators_1 = require("../../common/auth/decorators");
const errors_1 = require("../../common/errors");
const env_1 = require("../../config/env");
const prisma_service_1 = require("../../infra/prisma.service");
const payment_gateway_1 = require("../../ports/payment-gateway");
const payments_service_1 = require("./payments.service");
/**
 * SSLCommerz → us (X-01). The IPN is server-to-server; success / fail / cancel are the student's browser posting
 * the gateway's form, so they only ever trigger the same validated handler and then redirect to the result page.
 * IP allowlist for the IPN: with the real adapter (D-038).
 */
let GatewayController = class GatewayController {
    constructor(payments, prisma, env) {
        this.payments = payments;
        this.prisma = prisma;
        this.env = env;
    }
    async ipn(req, body) {
        await this.payments.handle('IPN', body ?? {}, req.ip ?? null);
        return 'OK';
    }
    success(q, b, r) { return this.redirect('SUCCESS_REDIRECT', q, b, r); }
    fail(q, b, r) { return this.redirect('FAIL_REDIRECT', q, b, r); }
    cancel(q, b, r) { return this.redirect('CANCEL_REDIRECT', q, b, r); }
    async redirect(kind, req, body, res) {
        let orderId = null;
        try {
            orderId = (await this.payments.handle(kind, body ?? {}, req.ip ?? null)).orderId;
        }
        catch {
            // The result page polls the server; reconciliation settles whatever failed here.
        }
        // A cross-site POST from the gateway carries no locale cookie: use the buyer's language.
        const owner = orderId ? await this.prisma.db.order.findUnique({ where: { id: orderId }, select: { user: { select: { preferredLocale: true } } } }) : null;
        const locale = owner?.user.preferredLocale ?? req.locale;
        const qs = orderId ? `?order=${orderId}` : '';
        res.redirect(303, `${this.env.WEB_ORIGIN}/${locale}/checkout/result${qs}`);
    }
    /**
     * Local stand-in for the gateway's hosted page (PAYMENT_GATEWAY=stub only): three buttons post the
     * same form fields SSLCommerz would, so the whole browser flow runs without credentials.
     */
    async stubCheckout(tranId, res) {
        if (this.env.PAYMENT_GATEWAY !== 'stub' || this.env.NODE_ENV === 'production')
            throw new errors_1.AppError('NOT_FOUND');
        const p = tranId ? await this.prisma.db.payment.findUnique({ where: { tranId } }) : null;
        if (!p)
            throw new errors_1.AppError('NOT_FOUND');
        const esc = (s) => s.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
        const form = (path, status, label) => `<form method="post" action="/api/v1/payments/sslcommerz/${path}"><input type="hidden" name="tran_id" value="${esc(p.tranId)}"><input type="hidden" name="val_id" value="${payment_gateway_1.StubPaymentGateway.valId({ tranId: p.tranId, amount: p.amount.toFixed(2) })}"><input type="hidden" name="amount" value="${p.amount.toFixed(2)}"><input type="hidden" name="currency" value="BDT"><input type="hidden" name="status" value="${status}"><button>${label}</button></form>`;
        res.type('html').send(`<!doctype html><meta charset="utf-8"><title>Stub gateway</title><h1>Stub payment: BDT ${p.amount.toFixed(2)}</h1>${form('success', 'VALID', 'Pay')}${form('fail', 'FAILED', 'Fail')}${form('cancel', 'CANCELLED', 'Cancel')}`);
    }
};
exports.GatewayController = GatewayController;
__decorate([
    (0, common_1.HttpCode)(200),
    (0, common_1.Post)('sslcommerz/ipn'),
    openapi.ApiResponse({ status: 200, type: String }),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], GatewayController.prototype, "ipn", null);
__decorate([
    (0, common_1.Post)('sslcommerz/success'),
    openapi.ApiResponse({ status: 201 }),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object, Object]),
    __metadata("design:returntype", void 0)
], GatewayController.prototype, "success", null);
__decorate([
    (0, common_1.Post)('sslcommerz/fail'),
    openapi.ApiResponse({ status: 201 }),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object, Object]),
    __metadata("design:returntype", void 0)
], GatewayController.prototype, "fail", null);
__decorate([
    (0, common_1.Post)('sslcommerz/cancel'),
    openapi.ApiResponse({ status: 201 }),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object, Object]),
    __metadata("design:returntype", void 0)
], GatewayController.prototype, "cancel", null);
__decorate([
    openapi.ApiOperation({ summary: "Local stand-in for the gateway's hosted page (PAYMENT_GATEWAY=stub only): three buttons post the\nsame form fields SSLCommerz would, so the whole browser flow runs without credentials." }),
    (0, common_1.Get)('stub/checkout'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Query)('tran_id')),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], GatewayController.prototype, "stubCheckout", null);
exports.GatewayController = GatewayController = __decorate([
    (0, swagger_1.ApiExcludeController)(),
    (0, decorators_1.Public)(),
    (0, throttler_1.SkipThrottle)(),
    (0, common_1.Controller)('payments'),
    __param(2, (0, common_1.Inject)(env_1.ENV)),
    __metadata("design:paramtypes", [payments_service_1.PaymentsService,
        prisma_service_1.PrismaService, Object])
], GatewayController);
//# sourceMappingURL=gateway.controller.js.map