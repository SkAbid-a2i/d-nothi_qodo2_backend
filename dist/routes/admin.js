"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_1 = require("../middleware/auth");
const adminController_1 = require("../controllers/adminController");
const router = (0, express_1.Router)();
router.get('/audit-logs', auth_1.authenticateToken, (0, auth_1.authorizeRole)(['systemadmin', 'admin']), adminController_1.getAuditLogs);
router.get('/stats', auth_1.authenticateToken, (0, auth_1.authorizeRole)(['systemadmin', 'admin']), adminController_1.getSystemStats);
router.put('/settings', auth_1.authenticateToken, (0, auth_1.authorizeRole)(['systemadmin']), adminController_1.updateSystemSettings);
exports.default = router;
//# sourceMappingURL=admin.js.map