"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminModule = void 0;
const common_1 = require("@nestjs/common");
const commerce_module_1 = require("../commerce/commerce.module");
const content_module_1 = require("../content/content.module");
const courses_module_1 = require("../courses/courses.module");
const learning_module_1 = require("../learning/learning.module");
const payments_module_1 = require("../payments/payments.module");
const admin_courses_controller_1 = require("./admin-courses.controller");
const admin_money_controller_1 = require("./admin-money.controller");
/** Admin screens that combine several modules (each read / write still goes through the owning service). */
let AdminModule = class AdminModule {
};
exports.AdminModule = AdminModule;
exports.AdminModule = AdminModule = __decorate([
    (0, common_1.Module)({ imports: [courses_module_1.CoursesModule, content_module_1.ContentModule, learning_module_1.LearningModule, commerce_module_1.CommerceModule, payments_module_1.PaymentsModule], controllers: [admin_courses_controller_1.AdminCoursesController, admin_money_controller_1.AdminMoneyController] })
], AdminModule);
//# sourceMappingURL=admin.module.js.map