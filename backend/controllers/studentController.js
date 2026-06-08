const db = require('../database');

// GET all students
exports.getStudents = (req, res) => {
  db.all('SELECT * FROM students', [], (err, rows) => {
    if (err) {
      console.error('Database query error:', err.message);
      return res.status(500).json({ error: 'Failed to retrieve students' });
    }
    res.json(rows);
  });
};

// POST add a new student
exports.addStudent = (req, res) => {
  const { name, course } = req.body;
  if (!name || !course) {
    return res.status(400).json({ error: 'Name and course are required fields' });
  }

  db.run(
    'INSERT INTO students (name, course) VALUES (?, ?)',
    [name, course],
    function (err) {
      if (err) {
        console.error('Database insert error:', err.message);
        return res.status(500).json({ error: 'Failed to add student' });
      }
      res.status(201).json({
        message: 'Student Added',
        student: { id: this.lastID, name, course }
      });
    }
  );
};

// PUT update an existing student (Enhanced CRUD)
exports.updateStudent = (req, res) => {
  const { id } = req.params;
  const { name, course } = req.body;

  if (!name || !course) {
    return res.status(400).json({ error: 'Name and course are required fields' });
  }

  db.run(
    'UPDATE students SET name = ?, course = ? WHERE id = ?',
    [name, course, id],
    function (err) {
      if (err) {
        console.error('Database update error:', err.message);
        return res.status(500).json({ error: 'Failed to update student' });
      }
      if (this.changes === 0) {
        return res.status(404).json({ error: 'Student not found' });
      }
      res.json({ message: 'Student Updated', student: { id: Number(id), name, course } });
    }
  );
};

// DELETE a student (Enhanced CRUD)
exports.deleteStudent = (req, res) => {
  const { id } = req.params;

  db.run(
    'DELETE FROM students WHERE id = ?',
    [id],
    function (err) {
      if (err) {
        console.error('Database delete error:', err.message);
        return res.status(500).json({ error: 'Failed to delete student' });
      }
      if (this.changes === 0) {
        return res.status(404).json({ error: 'Student not found' });
      }
      res.json({ message: 'Student Deleted', id: Number(id) });
    }
  );
};
