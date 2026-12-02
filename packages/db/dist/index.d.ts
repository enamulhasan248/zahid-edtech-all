import { PrismaClient } from './generated/prisma/client';
export * from './generated/prisma/client';
export * from './db/with-audit';
/** Prisma 7 talks to MySQL through the mariadb driver adapter. `url` = mysql://user:pass@host:port/db */
export declare function createPrismaClient(url: string, connectionLimit?: number): PrismaClient;
