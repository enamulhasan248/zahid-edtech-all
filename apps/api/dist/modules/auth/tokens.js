"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sha256 = exports.randomToken = void 0;
const node_crypto_1 = require("node:crypto");
/** 256-bit random value, URL-safe; only its sha256 is stored (Arch §6). */
const randomToken = () => (0, node_crypto_1.randomBytes)(32).toString('base64url');
exports.randomToken = randomToken;
const sha256 = (v) => (0, node_crypto_1.createHash)('sha256').update(v).digest('hex');
exports.sha256 = sha256;
//# sourceMappingURL=tokens.js.map