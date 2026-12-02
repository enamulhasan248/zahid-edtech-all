"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const strict_1 = __importDefault(require("node:assert/strict"));
const node_test_1 = require("node:test");
const index_1 = require("./index");
(0, node_test_1.test)('every template renders in en and bn with the link in text and html', () => {
    const cases = [
        ['verify_email', { name: 'Ayesha', url: 'https://x.bd/en/verify?token=abc' }],
        ['password_reset', { name: 'Ayesha', url: 'https://x.bd/en/reset?token=abc' }],
        ['teacher_welcome', { name: 'Tanvir', loginUrl: 'https://x.bd/en/login', expiresInHours: 72 }],
        ['receipt', { name: 'A', orderNo: 'ORD-2026-000001', courseTitle: 'C', amount: '1,000.00', paidAt: '2 Dec 2026', url: 'https://x.bd/en/learn/c' }],
        ['refund_notice', { name: 'A', orderNo: 'ORD-2026-000001', courseTitle: 'C', amount: '500.00', accessEnded: true, url: 'https://x.bd/en/account/orders/1' }],
        ['payment_review', { name: 'Admin', orderNo: 'ORD-2026-000001', status: 'ON_HOLD', amount: '1000.00', url: 'https://x.bd/en/admin/payments' }],
    ];
    for (const [t, d] of cases)
        for (const l of ['en', 'bn']) {
            const r = (0, index_1.renderEmail)(t, l, d);
            const url = 'url' in d ? d.url : d.loginUrl;
            strict_1.default.ok(r.subject.length > 5);
            strict_1.default.ok(r.text.includes(url) && r.html.includes(url));
            strict_1.default.ok(r.html.includes(`lang="${l}"`));
        }
});
(0, node_test_1.test)('escapes user text in html', () => {
    const r = (0, index_1.renderEmail)('verify_email', 'en', { name: '<script>x</script>', url: 'https://x.bd/?a=1&b=2' });
    strict_1.default.ok(!r.html.includes('<script>'));
    strict_1.default.ok(r.html.includes('a=1&amp;b=2'));
});
