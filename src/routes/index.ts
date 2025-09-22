import { Router } from 'express';
import authRoutes from './auth';
import userRoutes from './users';
import taskRoutes from './tasks';
import leaveRoutes from './leaves';
import dropdownRoutes from './dropdowns';
import fileRoutes from './files';
import permissionRoutes from './permissions';
import adminRoutes from './admin';
import reportRoutes from './reports';

const router = Router();

// Public routes
router.use('/api/auth', authRoutes);

// Protected routes
router.use('/api/users', userRoutes);
router.use('/api/tasks', taskRoutes);
router.use('/api/leaves', leaveRoutes);
router.use('/api/dropdowns', dropdownRoutes);
router.use('/api/files', fileRoutes);
router.use('/api/permissions', permissionRoutes);
router.use('/api/admin', adminRoutes);
router.use('/api/reports', reportRoutes);

export default router;