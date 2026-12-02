"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createPrismaClient = createPrismaClient;
// Public entry of @shikhi/db: the generated Prisma client, the audit helper and a client factory.
const adapter_mariadb_1 = require("@prisma/adapter-mariadb");
const client_1 = require("./generated/prisma/client");
__exportStar(require("./generated/prisma/client"), exports);
__exportStar(require("./db/with-audit"), exports);
/** Prisma 7 talks to MySQL through the mariadb driver adapter. `url` = mysql://user:pass@host:port/db */
function createPrismaClient(url, connectionLimit = 10) {
    const u = new URL(url);
    const adapter = new adapter_mariadb_1.PrismaMariaDb({
        host: u.hostname,
        port: Number(u.port || 3306),
        user: decodeURIComponent(u.username),
        password: decodeURIComponent(u.password),
        database: u.pathname.replace(/^\//, ''),
        connectionLimit,
        timezone: 'Z', // DATETIME columns hold UTC (DB doc)
    });
    return new client_1.PrismaClient({ adapter });
}
