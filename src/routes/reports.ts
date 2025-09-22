import { Router } from 'express';
import { authenticateToken, authorizeRole } from '../middleware/auth';
import { 
  getTaskReport, 
  getLeaveReport, 
  getDashboardStats,
  exportTaskReport,
  exportLeaveReport
} from '../controllers/reportController';

const router = Router();

// Protected routes
router.get('/tasks', authenticateToken, authorizeRole(['systemadmin', 'admin', 'supervisor']), getTaskReport);
router.get('/leaves', authenticateToken, authorizeRole(['systemadmin', 'admin', 'supervisor']), getLeaveReport);
router.get('/dashboard', authenticateToken, getDashboardStats);

// Export routes
router.get('/tasks/export', authenticateToken, authorizeRole(['systemadmin', 'admin', 'supervisor']), exportTaskReport);
router.get('/leaves/export', authenticateToken, authorizeRole(['systemadmin', 'admin', 'supervisor']), exportLeaveReport);

export default router;