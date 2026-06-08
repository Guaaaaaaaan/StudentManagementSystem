const express = require('express');
const router = express.Router();
const controller = require('../controllers/studentController');

// GET all students
router.get('/', controller.getStudents);

// POST add new student
router.post('/', controller.addStudent);

// PUT update existing student
router.put('/:id', controller.updateStudent);

// DELETE remove student
router.delete('/:id', controller.deleteStudent);

module.exports = router;
