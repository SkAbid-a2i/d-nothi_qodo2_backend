import { Router } from 'express';
import { authenticateToken, authorizeRole } from '../middleware/auth';
import { 
  getAuditLogs,
  getSystemStats,
  updateSystemSettings
} from '../controllers/adminController';

const router = Router();

// Admin only routes
router.get('/audit-logs', authenticateToken, authorizeRole(['systemadmin', 'admin']), getAuditLogs);
router.get('/stats', authenticateToken, authorizeRole(['systemadmin', 'admin']), getSystemStats);
router.put('/settings', authenticateToken, authorizeRole(['systemadmin']), updateSystemSettings);

export default router;