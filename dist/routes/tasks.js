"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_1 = require("../middleware/auth");
const taskController_1 = require("../controllers/taskController");
const router = (0, express_1.Router)();
router.get('/', auth_1.authenticateToken, (0, auth_1.authorizeRole)(['systemadmin', 'admin', 'supervisor']), taskController_1.getAllTasks);
router.get('/my', auth_1.authenticateToken, taskController_1.getMyTasks);
router.get('/team', auth_1.authenticateToken, (0, auth_1.authorizeRole)(['supervisor', 'admin', 'systemadmin']), taskController_1.getTeamTasks);
router.get('/:id', auth_1.authenticateToken, taskController_1.getTaskById);
router.post('/', auth_1.authenticateToken, taskController_1.createTask);
router.put('/:id', auth_1.authenticateToken, taskController_1.updateTask);
router.delete('/:id', auth_1.authenticateToken, taskController_1.deleteTask);
exports.default = router;
//# sourceMappingURL=tasks.js.map