"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TIME_ZONE = exports.OUTBOX_ROUTES = exports.QUEUE_DEFAULTS = exports.QUEUES = void 0;
/** Queues and retry policy (Arch §9). */
exports.QUEUES = ['email', 'payments', 'media', 'analytics', 'maintenance'];
const keep = { removeOnComplete: { age: 7 * 86400, count: 1000 }, removeOnFail: false }; // failed set = dead-letter list
exports.QUEUE_DEFAULTS = {
    email: { attempts: 5, backoff: { type: 'exponential', delay: 30_000 }, ...keep },
    payments: { attempts: 6, backoff: { type: 'exponential', delay: 60_000 }, ...keep },
    media: { attempts: 3, backoff: { type: 'exponential', delay: 10_000 }, ...keep },
    analytics: { attempts: 3, backoff: { type: 'exponential', delay: 60_000 }, ...keep },
    maintenance: { attempts: 3, backoff: { type: 'exponential', delay: 30_000 }, ...keep },
};
/** outbox_events.event_type → queue. Job name = event type. Unknown types are marked FAILED by the relay. */
exports.OUTBOX_ROUTES = {
    USER_REGISTERED: 'email',
    EMAIL_VERIFICATION_REQUESTED: 'email',
    PASSWORD_RESET_REQUESTED: 'email',
    TEACHER_CREATED: 'email',
    ORDER_PAID: 'email',
    REFUND_COMPLETED: 'email',
    PAYMENT_NEEDS_REVIEW: 'email',
    COURSE_PUBLISHED: 'maintenance',
    COURSE_CHANGED: 'maintenance',
    MEDIA_WEBHOOK: 'media',
    REFUND_REQUESTED: 'payments',
};
exports.TIME_ZONE = 'Asia/Dhaka';
//# sourceMappingURL=queues.js.map