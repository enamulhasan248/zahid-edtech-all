import { randomUUID } from 'node:crypto';
import type { Env } from '../config/env';

export const PAYMENT_GATEWAY = Symbol('PaymentGateway');

export interface GatewayValidation {
  status: 'VALID' | 'VALIDATED' | 'INVALID_TRANSACTION' | 'FAILED' | 'CANCELLED' | 'PENDING';
  tranId: string;
  valId: string | null;
  amount: string;
  currency: string;
  storeAmount: string | null;
  bankTranId: string | null;
  riskLevel: number | null;
  riskTitle: string | null;
  cardType: string | null;
  raw: Record<string, unknown>;
}

/**
 * SSLCommerz hosted checkout (Arch §6 Payments, §7.1). Real adapter later (D-038); every call is
 * stored in payment_gateway_events by the payments module, never by the adapter.
 */
export interface PaymentGateway {
  readonly name: string;
  initSession(o: {
    tranId: string;
    amount: string;
    currency: 'BDT';
    productName: string;
    customer: { name: string; email: string };
    urls: { success: string; fail: string; cancel: string; ipn: string };
  }): Promise<{ gatewayUrl: string; sessionKey: string; raw: Record<string, unknown> }>;
  validate(valId: string): Promise<GatewayValidation>;
  queryTransaction(tranId: string): Promise<GatewayValidation[]>;
  /** IPN / redirect payload signature (`verify_sign` / `verify_key`). */
  verifySignature(payload: Record<string, string>): boolean;
  refund(o: { bankTranId: string; amount: string; refundRef: string; remarks: string }): Promise<{ gatewayRefundRef: string | null; status: 'PROCESSING' | 'COMPLETED' | 'FAILED'; raw: Record<string, unknown> }>;
  refundStatus(gatewayRefundRef: string): Promise<{ status: 'PROCESSING' | 'COMPLETED' | 'FAILED'; raw: Record<string, unknown> }>;
}

/**
 * Stub for local work and tests (D-038): remembers sessions in memory and reports them as paid.
 * shortcut: one process only and lost on restart; replace with the SSLCommerz adapter (sandbox) in BE-4.2.
 */
export class StubPaymentGateway implements PaymentGateway {
  readonly name = 'stub';
  private readonly sessions = new Map<string, { amount: string; valId: string }>();
  constructor(private readonly env: Env) {}

  async initSession(o: Parameters<PaymentGateway['initSession']>[0]) {
    const sessionKey = randomUUID();
    this.sessions.set(o.tranId, { amount: o.amount, valId: `stub-val-${o.tranId}` });
    const gatewayUrl = `${this.env.API_PUBLIC_URL}/api/v1/payments/stub/checkout?tran_id=${encodeURIComponent(o.tranId)}`;
    return { gatewayUrl, sessionKey, raw: { status: 'SUCCESS', sessionkey: sessionKey, GatewayPageURL: gatewayUrl } };
  }

  async validate(valId: string): Promise<GatewayValidation> {
    const entry = [...this.sessions.entries()].find(([, s]) => s.valId === valId);
    if (!entry) return this.result('INVALID_TRANSACTION', '', null, '0.00');
    return this.result('VALID', entry[0], valId, entry[1].amount);
  }

  async queryTransaction(tranId: string) {
    const s = this.sessions.get(tranId);
    return s ? [this.result('VALID', tranId, s.valId, s.amount)] : [];
  }

  verifySignature() {
    return true;
  }

  async refund() {
    return { gatewayRefundRef: `stub-ref-${randomUUID()}`, status: 'PROCESSING' as const, raw: {} };
  }

  async refundStatus() {
    return { status: 'COMPLETED' as const, raw: {} };
  }

  private result(status: GatewayValidation['status'], tranId: string, valId: string | null, amount: string): GatewayValidation {
    return { status, tranId, valId, amount, currency: 'BDT', storeAmount: amount, bankTranId: valId && `stub-bank-${tranId}`, riskLevel: 0, riskTitle: 'Safe', cardType: 'STUB', raw: { status, tran_id: tranId } };
  }
}
