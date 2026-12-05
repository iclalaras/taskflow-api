import { Router } from 'express';
import { createTask } from './tasks/createTask.js';
import { listTasks } from './tasks/listTasks.js';
import { getTask } from './tasks/getTask.js';
import { updateTask } from './tasks/updateTask.js';
import { deleteTask } from './tasks/deleteTask.js';

const router = Router();
router.post('/', createTask);
router.get('/', listTasks);
router.get('/:id', getTask);
router.patch('/:id', updateTask);
router.delete('/:id', deleteTask);

export default router;
