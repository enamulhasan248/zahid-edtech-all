"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.JwtAuthGuard = void 0;
const common_1 = require("@nestjs/common");
const core_1 = require("@nestjs/core");
const jwt_1 = require("@nestjs/jwt");
const errors_1 = require("../errors");
const decorators_1 = require("./decorators");
/** Pipeline step 4: verifies the bearer access token (15 min JWT, Arch §6). */
let JwtAuthGuard = class JwtAuthGuard {
    constructor(jwt, reflector) {
        this.jwt = jwt;
        this.reflector = reflector;
    }
    async canActivate(context) {
        const req = context.switchToHttp().getRequest();
        const isPublic = this.reflector.getAllAndOverride(decorators_1.IS_PUBLIC, [context.getHandler(), context.getClass()]);
        const header = req.get('authorization');
        const token = header?.startsWith('Bearer ') ? header.slice(7) : undefined;
        if (token) {
            try {
                const c = await this.jwt.verifyAsync(token);
                req.user = { id: c.sub, role: c.role, sessionId: c.sid };
            }
            catch {
                if (!isPublic)
                    throw new errors_1.AppError('UNAUTHORIZED');
            }
        }
        if (!isPublic && !req.user)
            throw new errors_1.AppError('UNAUTHORIZED');
        return true;
    }
};
exports.JwtAuthGuard = JwtAuthGuard;
exports.JwtAuthGuard = JwtAuthGuard = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [jwt_1.JwtService,
        core_1.Reflector])
], JwtAuthGuard);
//# sourceMappingURL=jwt-auth.guard.js.map