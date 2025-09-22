"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_1 = require("../middleware/auth");
const upload_1 = require("../middleware/upload");
const fileController_1 = require("../controllers/fileController");
const router = (0, express_1.Router)();
router.post('/upload', auth_1.authenticateToken, upload_1.upload.single('file'), fileController_1.uploadFile);
router.get('/:id', auth_1.authenticateToken, fileController_1.getFileById);
router.delete('/:id', auth_1.authenticateToken, fileController_1.deleteFile);
exports.default = router;
//# sourceMappingURL=files.js.map