"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_1 = require("../middleware/auth");
const userController_1 = require("../controllers/userController");
const router = (0, express_1.Router)();
router.get('/profile', auth_1.authenticateToken, userController_1.getProfile);
router.put('/profile', auth_1.authenticateToken, userController_1.updateProfile);
router.get('/', auth_1.authenticateToken, (0, auth_1.authorizeRole)(['systemadmin', 'admin']), userController_1.getAllUsers);
router.get('/:id', auth_1.authenticateToken, (0, auth_1.authorizeRole)(['systemadmin', 'admin']), userController_1.getUserById);
router.post('/', auth_1.authenticateToken, (0, auth_1.authorizeRole)(['systemadmin', 'admin']), userController_1.createUser);
router.put('/:id', auth_1.authenticateToken, (0, auth_1.authorizeRole)(['systemadmin', 'admin']), userController_1.updateUser);
router.delete('/:id', auth_1.authenticateToken, (0, auth_1.authorizeRole)(['systemadmin', 'admin']), userController_1.deleteUser);
exports.default = router;
//# sourceMappingURL=users.js.map