import { Router } from 'express';
import { authenticate, authorize } from '../middleware/auth.js';
import { createTask, deleteTask, listTasks, updateTask } from '../controllers/taskController.js';

const router = Router();

router.use(authenticate);
router.get('/', listTasks);
router.post('/', authorize('admin', 'manager'), createTask);
router.patch('/:id', updateTask);
router.delete('/:id', authorize('admin', 'manager'), deleteTask);

export default router;


