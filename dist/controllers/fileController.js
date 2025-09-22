"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteFile = exports.getFileById = exports.uploadFile = void 0;
const File_1 = require("../models/File");
const User_1 = require("../models/User");
const fs_1 = __importDefault(require("fs"));
const uploadFile = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'No file uploaded' });
        }
        const userId = req.user.id;
        const user = await User_1.User.findByPk(userId);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        const fileSizeInMB = req.file.size / (1024 * 1024);
        if (user.usedStorage + fileSizeInMB > user.storageQuota) {
            return res.status(400).json({
                message: `Storage quota exceeded. You have ${user.storageQuota - user.usedStorage} MB remaining.`
            });
        }
        const fileRecord = await File_1.File.create({
            originalName: req.file.originalname,
            fileName: req.file.filename,
            path: req.file.path,
            mimeType: req.file.mimetype,
            size: req.file.size,
            uploadedById: userId,
            taskId: req.body.taskId,
            categoryId: req.body.categoryId
        });
        await user.update({ usedStorage: user.usedStorage + fileSizeInMB });
        return res.status(201).json({
            message: 'File uploaded successfully',
            file: fileRecord
        });
    }
    catch (error) {
        console.error('Error uploading file:', error);
        return res.status(500).json({ message: 'Internal server error' });
    }
};
exports.uploadFile = uploadFile;
const getFileById = async (req, res) => {
    try {
        const { id } = req.params;
        const file = await File_1.File.findByPk(id);
        if (!file) {
            return res.status(404).json({ message: 'File not found' });
        }
        const userId = req.user.id;
        if (file.uploadedById !== userId) {
            return res.status(403).json({ message: 'Not authorized to access this file' });
        }
        return res.json(file);
    }
    catch (error) {
        console.error('Error fetching file:', error);
        return res.status(500).json({ message: 'Internal server error' });
    }
};
exports.getFileById = getFileById;
const deleteFile = async (req, res) => {
    try {
        const { id } = req.params;
        const file = await File_1.File.findByPk(id);
        if (!file) {
            return res.status(404).json({ message: 'File not found' });
        }
        const userId = req.user.id;
        if (file.uploadedById !== userId) {
            return res.status(403).json({ message: 'Not authorized to delete this file' });
        }
        fs_1.default.unlinkSync(file.path);
        await file.destroy();
        const user = await User_1.User.findByPk(userId);
        if (user) {
            const fileSizeInMB = file.size / (1024 * 1024);
            await user.update({ usedStorage: Math.max(0, user.usedStorage - fileSizeInMB) });
        }
        return res.json({ message: 'File deleted successfully' });
    }
    catch (error) {
        console.error('Error deleting file:', error);
        return res.status(500).json({ message: 'Internal server error' });
    }
};
exports.deleteFile = deleteFile;
//# sourceMappingURL=fileController.js.map