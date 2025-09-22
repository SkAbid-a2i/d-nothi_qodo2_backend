"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_1 = require("../middleware/auth");
const leaveController_1 = require("../controllers/leaveController");
const router = (0, express_1.Router)();
router.get('/', auth_1.authenticateToken, (0, auth_1.authorizeRole)(['systemadmin', 'admin', 'supervisor']), leaveController_1.getAllLeaves);
router.get('/my', auth_1.authenticateToken, leaveController_1.getMyLeaves);
router.get('/:id', auth_1.authenticateToken, leaveController_1.getLeaveById);
router.post('/', auth_1.authenticateToken, leaveController_1.createLeave);
router.put('/:id', auth_1.authenticateToken, leaveController_1.updateLeave);
router.delete('/:id', auth_1.authenticateToken, leaveController_1.deleteLeave);
router.put('/:id/approve', auth_1.authenticateToken, (0, auth_1.authorizeRole)(['systemadmin', 'admin', 'supervisor']), leaveController_1.approveLeave);
router.put('/:id/reject', auth_1.authenticateToken, (0, auth_1.authorizeRole)(['systemadmin', 'admin', 'supervisor']), leaveController_1.rejectLeave);
exports.default = router;
//# sourceMappingURL=leaves.js.map