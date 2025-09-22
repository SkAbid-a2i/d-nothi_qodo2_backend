import { Router } from 'express';
import { authenticateToken } from '../middleware/auth';
import { upload } from '../middleware/upload';
import { 
  uploadFile, 
  getFileById, 
  deleteFile
} from '../controllers/fileController';

const router = Router();

// Protected routes
router.post('/upload', authenticateToken, upload.single('file'), uploadFile);
router.get('/:id', authenticateToken, getFileById);
router.delete('/:id', authenticateToken, deleteFile);

export default router;