"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.securityHeaders = securityHeaders;
const API_CSP = "default-src 'none'; frame-ancestors 'none'; base-uri 'none'";
// Swagger UI and the local stub checkout page render HTML from this origin.
const PAGE_CSP = "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; frame-ancestors 'none'; form-action 'self'";
/**
 * Headers on every API response (Arch §6 Platform hardening). Caddy adds HSTS and TLS in production; these hold
 * even when the API is reached directly.
 */
function securityHeaders(req, res, next) {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('X-Frame-Options', 'DENY');
    res.setHeader('Cross-Origin-Opener-Policy', 'same-origin');
    res.setHeader('Content-Security-Policy', req.path.startsWith('/api/docs') || req.path.startsWith('/api/v1/payments/stub') ? PAGE_CSP : API_CSP);
    next();
}
//# sourceMappingURL=security-headers.js.map