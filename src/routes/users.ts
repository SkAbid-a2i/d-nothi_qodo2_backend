import { Router } from 'express';
import { authenticateToken, authorizeRole } from '../middleware/auth';
import { 
  getAllUsers, 
  getUserById, 
  createUser, 
  updateUser, 
  deleteUser,
  getProfile,
  updateProfile
} from '../controllers/userController';

const router = Router();

// Public routes
router.get('/profile', authenticateToken, getProfile);
router.put('/profile', authenticateToken, updateProfile);

// Protected routes (admin only)
router.get('/', authenticateToken, authorizeRole(['systemadmin', 'admin']), getAllUsers);
router.get('/:id', authenticateToken, authorizeRole(['systemadmin', 'admin']), getUserById);
router.post('/', authenticateToken, authorizeRole(['systemadmin', 'admin']), createUser);
router.put('/:id', authenticateToken, authorizeRole(['systemadmin', 'admin']), updateUser);
router.delete('/:id', authenticateToken, authorizeRole(['systemadmin', 'admin']), deleteUser);

export default router;