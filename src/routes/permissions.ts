import { Router } from 'express';
import { authenticateToken, authorizeRole } from '../middleware/auth';
import { 
  getPermissions, 
  setPermission, 
  getRolePermissions
} from '../controllers/permissionController';

const router = Router();

// Admin only routes
router.get('/', authenticateToken, authorizeRole(['systemadmin']), getPermissions);
router.post('/', authenticateToken, authorizeRole(['systemadmin']), setPermission);
router.get('/role/:roleId', authenticateToken, authorizeRole(['systemadmin']), getRolePermissions);

export default router;