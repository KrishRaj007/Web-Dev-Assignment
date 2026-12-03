const express = require('express');
const students = require('../data/students');

const router = express.Router();

function parseId(rawId) {
  const id = Number(rawId);
  return Number.isInteger(id) && id > 0 ? id : null;
}

// GET /students - View all students
router.get('/', (req, res) => {
  res.status(200).json(students);
});

// GET /students/:id - View student by ID
router.get('/:id', (req, res) => {
  const id = parseId(req.params.id);
  if (!id) {
    return res.status(400).json({ message: 'Invalid student ID' });
  }

  const student = students.find((s) => s.id === id);
  if (!student) {
    return res.status(404).json({ message: 'Student not found' });
  }

  res.status(200).json(student);
});

// POST /students - Create a new student
router.post('/', (req, res) => {
  const { name, course } = req.body || {};

  if (!name || typeof name !== 'string' || !name.trim() || !course || typeof course !== 'string' || !course.trim()) {
    return res.status(400).json({ message: 'Invalid input: name and course are required' });
  }

  const nextId = students.length > 0 ? Math.max(...students.map((s) => s.id)) + 1 : 1;
  const newStudent = {
    id: nextId,
    name: name.trim(),
    course: course.trim()
  };

  students.push(newStudent);
  res.status(201).json(newStudent);
});

// PUT /students/:id - Update student by ID
router.put('/:id', (req, res) => {
  const id = parseId(req.params.id);
  if (!id) {
    return res.status(400).json({ message: 'Invalid student ID' });
  }

  const student = students.find((s) => s.id === id);
  if (!student) {
    return res.status(404).json({ message: 'Student not found' });
  }

  const { name, course } = req.body || {};
  if (
    (name === undefined && course === undefined) ||
    (name !== undefined && (typeof name !== 'string' || !name.trim())) ||
    (course !== undefined && (typeof course !== 'string' || !course.trim()))
  ) {
    return res.status(400).json({ message: 'Invalid input: provide valid name or course to update' });
  }

  if (name !== undefined) student.name = name.trim();
  if (course !== undefined) student.course = course.trim();

  res.status(200).json(student);
});

// DELETE /students/:id - Delete student by ID
router.delete('/:id', (req, res) => {
  const id = parseId(req.params.id);
  if (!id) {
    return res.status(400).json({ message: 'Invalid student ID' });
  }

  const index = students.findIndex((s) => s.id === id);
  if (index === -1) {
    return res.status(404).json({ message: 'Student not found' });
  }

  const [deleted] = students.splice(index, 1);
  res.status(200).json({ message: 'Student deleted', student: deleted });
});

module.exports = router;
