import { Router } from 'express';
import { authenticateToken, authorizeRole } from '../middleware/auth';
import { 
  getAllTasks, 
  getTaskById, 
  createTask, 
  updateTask, 
  deleteTask,
  getMyTasks,
  getTeamTasks
} from '../controllers/taskController';

const router = Router();

// Protected routes
router.get('/', authenticateToken, authorizeRole(['systemadmin', 'admin', 'supervisor']), getAllTasks);
router.get('/my', authenticateToken, getMyTasks);
router.get('/team', authenticateToken, authorizeRole(['supervisor', 'admin', 'systemadmin']), getTeamTasks);
router.get('/:id', authenticateToken, getTaskById);
router.post('/', authenticateToken, createTask);
router.put('/:id', authenticateToken, updateTask);
router.delete('/:id', authenticateToken, deleteTask);

export default router;