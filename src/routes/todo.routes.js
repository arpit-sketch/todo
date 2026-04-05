import express from 'express';
import { getTodos, createTodo, updateTodo, deleteTodo } from '../controllers/todo.controller.js';
import authMiddleware from '../middlewares/auth.middleware.js';

const router = express.Router();

// All todo routes require authentication
router.use(authMiddleware);

router.get('/', getTodos);
router.post('/', createTodo);
router.patch('/:id', updateTodo);
router.delete('/:id', deleteTodo);

export default router;