import Todo from '../models/todo.models.js';

export const getTodos = async (req, res) => {
    try {
        const todos = await Todo.find({ user: req.user._id }).sort({ createdAt: -1 });
        res.json({ todos });
    } catch (error) {
        console.error('Get todos error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

export const createTodo = async (req, res) => {
    try {
        const { title, priority = 'medium' } = req.body;

        // Validation
        if (!title || title.trim().length === 0) {
            return res.status(400).json({ message: 'Title is required' });
        }

        if (!['low', 'medium', 'high'].includes(priority)) {
            return res.status(400).json({ message: 'Priority must be low, medium, or high' });
        }

        const todo = new Todo({
            title: title.trim(),
            priority,
            user: req.user._id
        });

        await todo.save();

        res.status(201).json({ todo });
    } catch (error) {
        console.error('Create todo error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

export const updateTodo = async (req, res) => {
    try {
        const { id } = req.params;
        const updates = req.body;

        // Validation
        if (updates.title && (typeof updates.title !== 'string' || updates.title.trim().length === 0)) {
            return res.status(400).json({ message: 'Title cannot be empty' });
        }

        if (updates.priority && !['low', 'medium', 'high'].includes(updates.priority)) {
            return res.status(400).json({ message: 'Priority must be low, medium, or high' });
        }

        if (updates.completed !== undefined && typeof updates.completed !== 'boolean') {
            return res.status(400).json({ message: 'Completed must be a boolean' });
        }

        const todo = await Todo.findOneAndUpdate(
            { _id: id, user: req.user._id },
            updates,
            { new: true }
        );

        if (!todo) {
            return res.status(404).json({ message: 'Todo not found' });
        }

        res.json({ todo });
    } catch (error) {
        console.error('Update todo error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

export const deleteTodo = async (req, res) => {
    try {
        const { id } = req.params;

        const todo = await Todo.findOneAndDelete({ _id: id, user: req.user._id });

        if (!todo) {
            return res.status(404).json({ message: 'Todo not found' });
        }

        res.status(204).send();
    } catch (error) {
        console.error('Delete todo error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};