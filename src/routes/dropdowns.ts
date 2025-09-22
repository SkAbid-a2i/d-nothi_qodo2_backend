import { Router } from 'express';
import { authenticateToken, authorizeRole } from '../middleware/auth';
import { 
  getAllDropdowns, 
  getDropdownById, 
  createDropdown, 
  updateDropdown, 
  deleteDropdown,
  getDropdownsByName
} from '../controllers/dropdownController';

const router = Router();

// Public routes
router.get('/name/:name', getDropdownsByName);

// Protected routes (admin only)
router.get('/', authenticateToken, authorizeRole(['systemadmin', 'admin']), getAllDropdowns);
router.get('/:id', authenticateToken, authorizeRole(['systemadmin', 'admin']), getDropdownById);
router.post('/', authenticateToken, authorizeRole(['systemadmin', 'admin']), createDropdown);
router.put('/:id', authenticateToken, authorizeRole(['systemadmin', 'admin']), updateDropdown);
router.delete('/:id', authenticateToken, authorizeRole(['systemadmin', 'admin']), deleteDropdown);

export default router;