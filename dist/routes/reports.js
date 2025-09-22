"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_1 = require("../middleware/auth");
const reportController_1 = require("../controllers/reportController");
const router = (0, express_1.Router)();
router.get('/tasks', auth_1.authenticateToken, (0, auth_1.authorizeRole)(['systemadmin', 'admin', 'supervisor']), reportController_1.getTaskReport);
router.get('/leaves', auth_1.authenticateToken, (0, auth_1.authorizeRole)(['systemadmin', 'admin', 'supervisor']), reportController_1.getLeaveReport);
router.get('/dashboard', auth_1.authenticateToken, reportController_1.getDashboardStats);
router.get('/tasks/export', auth_1.authenticateToken, (0, auth_1.authorizeRole)(['systemadmin', 'admin', 'supervisor']), reportController_1.exportTaskReport);
router.get('/leaves/export', auth_1.authenticateToken, (0, auth_1.authorizeRole)(['systemadmin', 'admin', 'supervisor']), reportController_1.exportLeaveReport);
exports.default = router;
//# sourceMappingURL=reports.js.map