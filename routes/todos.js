const express = require('express');
const router = express.Router();
const Todo = require('../src/models/Todo');

// @desc    Get all todos
// @route   GET /api/todos
// @access  Public
router.get('/', async (req, res, next) => {
  try {
    const { page = 1, limit = 10, completed, category, priority, sortBy = 'createdAt', order = 'desc' } = req.query;
    
    // Build filter object
    const filter = {};
    if (completed !== undefined) filter.completed = completed === 'true';
    if (category) filter.category = category;
    if (priority) filter.priority = priority;

    // Build sort object
    const sort = {};
    sort[sortBy] = order === 'desc' ? -1 : 1;

    const todos = await Todo.find(filter)
      .sort(sort)
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Todo.countDocuments(filter);

    res.json({
      success: true,
      count: todos.length,
      total,
      totalPages: Math.ceil(total / limit),
      currentPage: parseInt(page),
      data: todos
    });
  } catch (error) {
    next(error);
  }
});

// @desc    Get single todo
// @route   GET /api/todos/:id
// @access  Public
router.get('/:id', async (req, res, next) => {
  try {
    const todo = await Todo.findById(req.params.id);
    
    if (!todo) {
      return res.status(404).json({
        success: false,
        error: 'Todo not found'
      });
    }

    res.json({
      success: true,
      data: todo
    });
  } catch (error) {
    next(error);
  }
});

// @desc    Create new todo
// @route   POST /api/todos
// @access  Public
router.post('/', async (req, res, next) => {
  try {
    const todo = await Todo.create(req.body);

    res.status(201).json({
      success: true,
      data: todo
    });
  } catch (error) {
    next(error);
  }
});

// @desc    Update todo
// @route   PUT /api/todos/:id
// @access  Public
router.put('/:id', async (req, res, next) => {
  try {
    let todo = await Todo.findById(req.params.id);

    if (!todo) {
      return res.status(404).json({
        success: false,
        error: 'Todo not found'
      });
    }

    todo = await Todo.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    res.json({
      success: true,
      data: todo
    });
  } catch (error) {
    next(error);
  }
});

// @desc    Delete todo
// @route   DELETE /api/todos/:id
// @access  Public
router.delete('/:id', async (req, res, next) => {
  try {
    const todo = await Todo.findById(req.params.id);

    if (!todo) {
      return res.status(404).json({
        success: false,
        error: 'Todo not found'
      });
    }

    await Todo.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      data: {}
    });
  } catch (error) {
    next(error);
  }
});

// @desc    Toggle todo completion
// @route   PATCH /api/todos/:id/toggle
// @access  Public
router.patch('/:id/toggle', async (req, res, next) => {
  try {
    const todo = await Todo.findById(req.params.id);

    if (!todo) {
      return res.status(404).json({
        success: false,
        error: 'Todo not found'
      });
    }

    todo.completed = !todo.completed;
    await todo.save();

    res.json({
      success: true,
      data: todo
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;