"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.S3ObjectStorage = exports.OBJECT_STORAGE = void 0;
const client_s3_1 = require("@aws-sdk/client-s3");
const s3_presigned_post_1 = require("@aws-sdk/s3-presigned-post");
const s3_request_presigner_1 = require("@aws-sdk/s3-request-presigner");
exports.OBJECT_STORAGE = Symbol('ObjectStorage');
class S3ObjectStorage {
    constructor(env) {
        this.bucket = env.S3_BUCKET;
        this.s3 = new client_s3_1.S3Client({
            region: env.S3_REGION,
            endpoint: env.S3_ENDPOINT,
            forcePathStyle: env.S3_FORCE_PATH_STYLE,
            // No keys in prod: the EC2 instance role provides credentials (Arch §10).
            credentials: env.S3_ACCESS_KEY_ID && env.S3_SECRET_ACCESS_KEY
                ? { accessKeyId: env.S3_ACCESS_KEY_ID, secretAccessKey: env.S3_SECRET_ACCESS_KEY }
                : undefined,
        });
    }
    async presignPost({ key, contentType, maxBytes, ttlSeconds = 900 }) {
        const { url, fields } = await (0, s3_presigned_post_1.createPresignedPost)(this.s3, {
            Bucket: this.bucket,
            Key: key,
            Conditions: [
                ['content-length-range', 1, maxBytes],
                ['eq', '$Content-Type', contentType],
            ],
            Fields: { 'Content-Type': contentType },
            Expires: ttlSeconds,
        });
        return { url, fields, expiresAt: new Date(Date.now() + ttlSeconds * 1000) };
    }
    async presignGet(key, { ttlSeconds = 300, downloadName } = {}) {
        const cmd = new client_s3_1.GetObjectCommand({
            Bucket: this.bucket,
            Key: key,
            ResponseContentDisposition: downloadName ? `attachment; filename*=UTF-8''${encodeURIComponent(downloadName)}` : undefined,
        });
        const url = await (0, s3_request_presigner_1.getSignedUrl)(this.s3, cmd, { expiresIn: ttlSeconds });
        return { url, expiresAt: new Date(Date.now() + ttlSeconds * 1000) };
    }
    async head(key) {
        try {
            const r = await this.s3.send(new client_s3_1.HeadObjectCommand({ Bucket: this.bucket, Key: key }));
            return { sizeBytes: Number(r.ContentLength ?? 0), contentType: r.ContentType ?? null };
        }
        catch (e) {
            if (e.$metadata?.httpStatusCode === 404)
                return null;
            throw e;
        }
    }
    async delete(key) {
        await this.s3.send(new client_s3_1.DeleteObjectCommand({ Bucket: this.bucket, Key: key }));
    }
    async ping() {
        await this.s3.send(new client_s3_1.HeadBucketCommand({ Bucket: this.bucket }));
    }
    async ensureBucket() {
        try {
            await this.ping();
        }
        catch {
            await this.s3.send(new client_s3_1.CreateBucketCommand({ Bucket: this.bucket }));
        }
    }
}
exports.S3ObjectStorage = S3ObjectStorage;
//# sourceMappingURL=object-storage.js.map