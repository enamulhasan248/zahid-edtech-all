"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.StubVideoProvider = exports.VIDEO_PROVIDER = void 0;
const node_crypto_1 = require("node:crypto");
exports.VIDEO_PROVIDER = Symbol('VideoProvider');
/** Stub: videos live in the private S3 bucket, no transcoding; webhook signed with VIDEO_WEBHOOK_SECRET. */
class StubVideoProvider {
    constructor(storage, env) {
        this.storage = storage;
        this.env = env;
        this.provider = 'S3';
    }
    async createUpload(o) {
        return { kind: 's3-post', post: await this.storage.presignPost({ key: o.storageKey, contentType: o.mimeType, maxBytes: o.maxBytes }) };
    }
    async afterUpload() {
        return { status: 'READY' };
    }
    playback(storageKey, { ttlSeconds = 7200 }) {
        return this.storage.presignGet(storageKey, { ttlSeconds });
    }
    verifyWebhook(headers, rawBody) {
        const sig = headers['x-webhook-signature'];
        if (typeof sig !== 'string')
            return false;
        const want = (0, node_crypto_1.createHmac)('sha256', this.env.VIDEO_WEBHOOK_SECRET).update(rawBody).digest('hex');
        return sig.length === want.length && (0, node_crypto_1.timingSafeEqual)(Buffer.from(sig), Buffer.from(want));
    }
    parseWebhook(body) {
        const b = body;
        if (typeof b?.storageKey !== 'string' || (b.status !== 'READY' && b.status !== 'FAILED'))
            throw new Error('bad webhook body');
        return { storageKey: b.storageKey, status: b.status, durationSeconds: b.durationSeconds, error: b.error };
    }
}
exports.StubVideoProvider = StubVideoProvider;
//# sourceMappingURL=video-provider.js.map