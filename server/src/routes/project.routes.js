import { Router } from 'express';
import { authenticate, authorize } from '../middleware/auth.js';
import { createProject, deleteProject, getProject, listProjects, updateProject } from '../controllers/projectController.js';

const router = Router();

router.use(authenticate);
router.get('/', listProjects);
router.get('/:id', getProject);
router.post('/', authorize('admin', 'manager'), createProject);
router.patch('/:id', authorize('admin', 'manager'), updateProject);
router.delete('/:id', authorize('admin', 'manager'), deleteProject);

export default router;


