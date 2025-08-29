import { Router } from 'express';
import { authenticateUser } from '../middleware/auth.js';
import {
  createTask,
  getTasks,
  getTask,
  updateTask,
  deleteTask,
  bulkUpdateTasks
} from '../controllers/taskController.js';

const router = Router();

// Apply authentication middleware to all routes
router.use(authenticateUser);

/**
 * @route   POST /api/tasks
 * @desc    Create a new task
 * @access  Private
 */
router.post('/', createTask);

/**
 * @route   GET /api/tasks
 * @desc    Get all tasks for authenticated user
 * @access  Private
 * @query   page, limit, status, search, sortBy, sortOrder
 */
router.get('/', getTasks);

/**
 * @route   GET /api/tasks/:id
 * @desc    Get a single task
 * @access  Private
 */
router.get('/:id', getTask);

/**
 * @route   PUT /api/tasks/:id
 * @desc    Update a task
 * @access  Private
 */
router.put('/:id', updateTask);

/**
 * @route   DELETE /api/tasks/:id
 * @desc    Delete a task
 * @access  Private
 */
router.delete('/:id', deleteTask);

/**
 * @route   PUT /api/tasks/bulk
 * @desc    Bulk update multiple tasks
 * @access  Private
 */
router.put('/bulk', bulkUpdateTasks);

export default router;