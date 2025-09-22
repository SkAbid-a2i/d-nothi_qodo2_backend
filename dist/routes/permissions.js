"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_1 = require("../middleware/auth");
const permissionController_1 = require("../controllers/permissionController");
const router = (0, express_1.Router)();
router.get('/', auth_1.authenticateToken, (0, auth_1.authorizeRole)(['systemadmin']), permissionController_1.getPermissions);
router.post('/', auth_1.authenticateToken, (0, auth_1.authorizeRole)(['systemadmin']), permissionController_1.setPermission);
router.get('/role/:roleId', auth_1.authenticateToken, (0, auth_1.authorizeRole)(['systemadmin']), permissionController_1.getRolePermissions);
exports.default = router;
//# sourceMappingURL=permissions.js.map