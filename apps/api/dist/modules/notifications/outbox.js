"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.enqueue = enqueue;
/** Side effect written in the caller's transaction (Arch §1 #3); the worker relays it. Never put secrets in payload. */
function enqueue(tx, e) {
    return tx.outboxEvent.create({
        data: { eventType: e.eventType, aggregateType: e.aggregateType, aggregateId: e.aggregateId, payload: (e.payload ?? {}), dedupeKey: e.dedupeKey },
    });
}
//# sourceMappingURL=outbox.js.map