import { Request, Response } from 'express';
import { File } from '../models/File';
import { User } from '../models/User';
import fs from 'fs';
import path from 'path';

// Upload file
export const uploadFile = async (req: Request, res: Response): Promise<Response> => {
  try {
    // Check if file was uploaded
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    // Get user
    const userId = (req as any).user.id;
    const user = await User.findByPk(userId);
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Check storage quota
    const fileSizeInMB = req.file.size / (1024 * 1024);
    if (user.usedStorage + fileSizeInMB > user.storageQuota) {
      return res.status(400).json({ 
        message: `Storage quota exceeded. You have ${user.storageQuota - user.usedStorage} MB remaining.` 
      });
    }

    // Create file record - using correct field names from multer middleware
    const fileRecord = await File.create({
      originalName: req.file.originalname,
      fileName: req.file.filename,
      filePath: path.join('uploads', req.file.filename), // Construct correct file path
      mimeType: req.file.mimetype,
      size: req.file.size,
      userId: userId,
      taskId: req.body.taskId,
      categoryId: req.body.categoryId
    });

    // Update user's used storage
    await user.update({ usedStorage: user.usedStorage + fileSizeInMB });

    return res.status(201).json({ 
      message: 'File uploaded successfully', 
      file: fileRecord 
    });
  } catch (error) {
    console.error('Error uploading file:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

// Get file by ID
export const getFileById = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { id } = req.params;
    const file = await File.findByPk(id);

    if (!file) {
      return res.status(404).json({ message: 'File not found' });
    }

    // Check if user has permission to access this file
    const userId = (req as any).user.id;
    if (file.userId !== userId) {
      // TODO: Add additional permission checks for admins/supervisors
      return res.status(403).json({ message: 'Not authorized to access this file' });
    }

    return res.json(file);
  } catch (error) {
    console.error('Error fetching file:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

// Delete file
export const deleteFile = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { id } = req.params;
    const file = await File.findByPk(id);

    if (!file) {
      return res.status(404).json({ message: 'File not found' });
    }

    // Check if user has permission to delete this file
    const userId = (req as any).user.id;
    if (file.userId !== userId) {
      return res.status(403).json({ message: 'Not authorized to delete this file' });
    }

    // Delete file from filesystem
    const fullPath = path.join(__dirname, '../../', file.filePath);
    if (fs.existsSync(fullPath)) {
      fs.unlinkSync(fullPath);
    }

    // Delete file record from database
    await file.destroy();

    // Update user's used storage
    const user = await User.findByPk(userId);
    if (user) {
      const fileSizeInMB = file.size / (1024 * 1024);
      await user.update({ usedStorage: Math.max(0, user.usedStorage - fileSizeInMB) });
    }

    return res.json({ message: 'File deleted successfully' });
  } catch (error) {
    console.error('Error deleting file:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};