"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.StubPaymentGateway = exports.PAYMENT_GATEWAY = void 0;
const node_crypto_1 = require("node:crypto");
exports.PAYMENT_GATEWAY = Symbol('PaymentGateway');
/**
 * Stub for local work and tests (D-038). Stateless: the `val_id` carries what SSLCommerz' validation API would
 * return, so the API and the worker agree without shared memory.
 * shortcut: `queryTransaction` only knows payments marked with `markPaid()` in this process (tests of a lost IPN);
 * replace with the SSLCommerz adapter (sandbox) when credentials arrive.
 */
class StubPaymentGateway {
    constructor(env) {
        this.env = env;
        this.name = 'stub';
        this.paidAtGateway = new Map(); // tranId → val_id
    }
    static valId(p) {
        return `stub.${Buffer.from(JSON.stringify(p)).toString('base64url')}`;
    }
    markPaid(p) {
        this.paidAtGateway.set(p.tranId, StubPaymentGateway.valId(p));
    }
    async initSession(o) {
        const sessionKey = (0, node_crypto_1.randomUUID)();
        const gatewayUrl = `${this.env.API_PUBLIC_URL}/api/v1/payments/stub/checkout?tran_id=${encodeURIComponent(o.tranId)}`;
        return { gatewayUrl, sessionKey, raw: { status: 'SUCCESS', sessionkey: sessionKey, GatewayPageURL: gatewayUrl } };
    }
    async validate(valId) {
        let p;
        try {
            p = JSON.parse(Buffer.from(valId.replace(/^stub\./, ''), 'base64url').toString('utf8'));
        }
        catch {
            return this.result({ tranId: '', amount: '0.00', status: 'INVALID_TRANSACTION' }, null);
        }
        return this.result(p, valId);
    }
    async queryTransaction(tranId) {
        const valId = this.paidAtGateway.get(tranId);
        return valId ? [await this.validate(valId)] : [];
    }
    verifySignature(payload) {
        return payload.verify_sign !== 'bad'; // tests send 'bad' to exercise the rejection path
    }
    async refund() {
        return { gatewayRefundRef: `stub-ref-${(0, node_crypto_1.randomUUID)()}`, status: 'PROCESSING', raw: {} };
    }
    async refundStatus() {
        return { status: 'COMPLETED', raw: {} };
    }
    result(p, valId) {
        const status = p.status ?? 'VALID';
        return {
            status, tranId: p.tranId, valId, amount: p.amount, currency: p.currency ?? 'BDT', storeAmount: (Number(p.amount) * 0.975).toFixed(2),
            bankTranId: valId && `stub-bank-${p.tranId}`, riskLevel: p.riskLevel ?? 0, riskTitle: p.riskLevel ? 'Risky' : 'Safe', cardType: 'STUB-VISA', raw: { status, tran_id: p.tranId, amount: p.amount },
        };
    }
}
exports.StubPaymentGateway = StubPaymentGateway;
//# sourceMappingURL=payment-gateway.js.map