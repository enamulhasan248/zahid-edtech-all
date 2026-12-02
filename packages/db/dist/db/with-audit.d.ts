import type { PrismaClient, Prisma } from '../generated/prisma/client';
export interface AuditContext {
    userId: string | null;
    role?: string | null;
    requestId: string;
    ip?: string | null;
    userAgent?: string | null;
    source: string;
}
export interface AuditOptions {
    action?: string;
    reason?: string;
    timeoutMs?: number;
}
export declare function withAudit<T>(prisma: PrismaClient, ctx: AuditContext, fn: (tx: Prisma.TransactionClient) => Promise<T>, opts?: AuditOptions): Promise<T>;
export declare const withSystem: <T>(prisma: PrismaClient, job: string, fn: (tx: Prisma.TransactionClient) => Promise<T>) => Promise<T>;
export declare function mapDbError(e: unknown): {
    status: number;
    code: string;
    message: string;
} | null;
