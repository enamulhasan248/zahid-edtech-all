"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.securityHeaders = void 0;
const API_CSP = "default-src 'none'; frame-ancestors 'none'; base-uri 'none'";
// Swagger UI and the local stub checkout page render HTML from this origin.
const PAGE_CSP = "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; frame-ancestors 'none'; form-action 'self'";
/** The stub checkout's Pay / Fail / Cancel forms post here, and the answer redirects to the web app (form-action covers redirects). */
const STUB_CSP = (webOrigin) => `${PAGE_CSP} ${webOrigin}`;
/**
 * Headers on every API response (Arch §6 Platform hardening). Caddy adds HSTS and TLS in production; these hold
 * even when the API is reached directly.
 */
const securityHeaders = (webOrigin) => (req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('X-Frame-Options', 'DENY');
    res.setHeader('Cross-Origin-Opener-Policy', 'same-origin');
    res.setHeader('Content-Security-Policy', req.path.startsWith('/api/v1/payments/stub') ? STUB_CSP(webOrigin) : req.path.startsWith('/api/docs') ? PAGE_CSP : API_CSP);
    next();
};
exports.securityHeaders = securityHeaders;
//# sourceMappingURL=security-headers.js.map