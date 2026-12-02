"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CommerceModule = void 0;
const common_1 = require("@nestjs/common");
const analytics_module_1 = require("../analytics/analytics.module");
const payments_module_1 = require("../payments/payments.module");
const commerce_emails_1 = require("./commerce-emails");
const commerce_controller_1 = require("./commerce.controller");
const commerce_service_1 = require("./commerce.service");
let CommerceModule = class CommerceModule {
};
exports.CommerceModule = CommerceModule;
exports.CommerceModule = CommerceModule = __decorate([
    (0, common_1.Module)({ imports: [analytics_module_1.AnalyticsModule, payments_module_1.PaymentsModule], controllers: [commerce_controller_1.CommerceController], providers: [commerce_service_1.CommerceService, commerce_emails_1.CommerceEmails], exports: [commerce_service_1.CommerceService] })
], CommerceModule);
//# sourceMappingURL=commerce.module.js.map