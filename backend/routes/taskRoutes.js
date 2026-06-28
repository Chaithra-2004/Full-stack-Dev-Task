const express = require('express');
const router = express.Router();
const { check } = require('express-validator');
const { getTasks, createTask, updateTask, deleteTask } = require('../controllers/taskController');

// Validation rules
const taskValidation = [
  check('title', 'Title is required').not().isEmpty(),
  check('title', 'Title cannot exceed 100 characters').isLength({ max: 100 }),
];

const updateValidation = [
  check('title', 'Title cannot exceed 100 characters').optional().isLength({ max: 100 })
];

router.route('/')
  .get(getTasks)
  .post(taskValidation, createTask);

router.route('/:id')
  .put(updateValidation, updateTask)
  .delete(deleteTask);

module.exports = router;
