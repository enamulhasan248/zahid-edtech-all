"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CourseRole = exports.COURSE_ROLE = exports.Roles = exports.ROLES = exports.Public = exports.IS_PUBLIC = void 0;
const common_1 = require("@nestjs/common");
exports.IS_PUBLIC = 'isPublic';
/** Route needs no access token (pipeline step 4). A token, if sent and valid, still sets req.user. */
const Public = () => (0, common_1.SetMetadata)(exports.IS_PUBLIC, true);
exports.Public = Public;
exports.ROLES = 'roles';
/** Platform roles allowed on the route (pipeline step 5, RolesGuard). */
const Roles = (...roles) => (0, common_1.SetMetadata)(exports.ROLES, roles);
exports.Roles = Roles;
exports.COURSE_ROLE = 'courseRole';
/** Course-level role on the course behind a route param (CourseRoleGuard). Platform admins always pass. */
const CourseRole = (role, param = 'courseId', resource = 'course') => (0, common_1.SetMetadata)(exports.COURSE_ROLE, { role, param, resource });
exports.CourseRole = CourseRole;
//# sourceMappingURL=decorators.js.map