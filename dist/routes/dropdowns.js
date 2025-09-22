"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_1 = require("../middleware/auth");
const dropdownController_1 = require("../controllers/dropdownController");
const router = (0, express_1.Router)();
router.get('/name/:name', dropdownController_1.getDropdownsByName);
router.get('/', auth_1.authenticateToken, (0, auth_1.authorizeRole)(['systemadmin', 'admin']), dropdownController_1.getAllDropdowns);
router.get('/:id', auth_1.authenticateToken, (0, auth_1.authorizeRole)(['systemadmin', 'admin']), dropdownController_1.getDropdownById);
router.post('/', auth_1.authenticateToken, (0, auth_1.authorizeRole)(['systemadmin', 'admin']), dropdownController_1.createDropdown);
router.put('/:id', auth_1.authenticateToken, (0, auth_1.authorizeRole)(['systemadmin', 'admin']), dropdownController_1.updateDropdown);
router.delete('/:id', auth_1.authenticateToken, (0, auth_1.authorizeRole)(['systemadmin', 'admin']), dropdownController_1.deleteDropdown);
exports.default = router;
//# sourceMappingURL=dropdowns.js.map