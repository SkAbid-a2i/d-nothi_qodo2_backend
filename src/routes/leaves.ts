import { Router } from 'express';
import { authenticateToken, authorizeRole } from '../middleware/auth';
import { 
  getAllLeaves, 
  getLeaveById, 
  createLeave, 
  updateLeave, 
  deleteLeave,
  getMyLeaves,
  approveLeave,
  rejectLeave
} from '../controllers/leaveController';

const router = Router();

// Protected routes
router.get('/', authenticateToken, authorizeRole(['systemadmin', 'admin', 'supervisor']), getAllLeaves);
router.get('/my', authenticateToken, getMyLeaves);
router.get('/:id', authenticateToken, getLeaveById);
router.post('/', authenticateToken, createLeave);
router.put('/:id', authenticateToken, updateLeave);
router.delete('/:id', authenticateToken, deleteLeave);

// Admin/supervisor routes for approval
router.put('/:id/approve', authenticateToken, authorizeRole(['systemadmin', 'admin', 'supervisor']), approveLeave);
router.put('/:id/reject', authenticateToken, authorizeRole(['systemadmin', 'admin', 'supervisor']), rejectLeave);

export default router;