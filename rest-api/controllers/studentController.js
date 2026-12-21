const { pool } = require('../config/db');

const FIELDS = [
  'full_name', 'email', 'phone', 'gender', 'course',
  'department', 'college_name', 'state', 'city',
];

function cleanStudent(body, partial = false) {
  const result = {};
  for (const field of FIELDS) {
    if (Object.prototype.hasOwnProperty.call(body, field)) {
      result[field] = typeof body[field] === 'string' ? body[field].trim() : '';
    } else if (!partial) {
      result[field] = '';
    }
  }
  return result;
}

function validateStudent(student, partial = false) {
  const missing = FIELDS.filter((field) => !partial || Object.prototype.hasOwnProperty.call(student, field))
    .filter((field) => !student[field]);
  if (missing.length) {
    return `Required fields missing or empty: ${missing.join(', ')}`;
  }
  if (student.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(student.email)) {
    return 'Please provide a valid email address.';
  }
  if (student.email && student.email.length > 190) return 'Email must be 190 characters or fewer.';
  if (student.full_name && student.full_name.length > 150) return 'Full name must be 150 characters or fewer.';
  return null;
}

async function health(_req, res, next) {
  try {
    const [rows] = await pool.query('SELECT DATABASE() AS database_name, VERSION() AS mysql_version');
    res.json({ status: 'ok', database: rows[0].database_name, mysql_version: rows[0].mysql_version });
  } catch (error) {
    next(error);
  }
}

async function listStudents(req, res, next) {
  try {
    const [rows] = await pool.execute(
      `SELECT id, full_name, email, phone, gender, course, department,
              college_name, state, city, created_at
       FROM students ORDER BY created_at DESC, id DESC`
    );
    res.json({ total: rows.length, students: rows });
  } catch (error) {
    next(error);
  }
}

async function getStudent(req, res, next) {
  try {
    const [rows] = await pool.execute(
      `SELECT id, full_name, email, phone, gender, course, department,
              college_name, state, city, created_at
       FROM students WHERE id = ?`,
      [Number(req.params.id)]
    );
    if (!rows.length) return res.status(404).json({ error: 'Student not found.' });
    res.json({ student: rows[0] });
  } catch (error) {
    next(error);
  }
}

async function createStudent(req, res, next) {
  try {
    const student = cleanStudent(req.body || {});
    const validationError = validateStudent(student);
    if (validationError) return res.status(400).json({ error: validationError });

    const [result] = await pool.execute(
      `INSERT INTO students
       (full_name, email, phone, gender, course, department, college_name, state, city)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      FIELDS.map((field) => student[field])
    );
    const [rows] = await pool.execute(
      `SELECT id, full_name, email, phone, gender, course, department,
              college_name, state, city, created_at
       FROM students WHERE id = ?`,
      [result.insertId]
    );
    res.status(201).json({ message: 'Student registered successfully.', student: rows[0] });
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') return res.status(409).json({ error: 'This email address is already registered.' });
    next(error);
  }
}

async function updateStudent(req, res, next) {
  try {
    const studentId = Number(req.params.id);
    const student = cleanStudent(req.body || {}, true);
    const fields = FIELDS.filter((field) => Object.prototype.hasOwnProperty.call(student, field));
    if (!fields.length) return res.status(400).json({ error: 'Provide at least one editable student field.' });
    const validationError = validateStudent(student, true);
    if (validationError) return res.status(400).json({ error: validationError });

    const [result] = await pool.execute(
      `UPDATE students SET ${fields.map((field) => `\`${field}\` = ?`).join(', ')} WHERE id = ?`,
      [...fields.map((field) => student[field]), studentId]
    );
    if (!result.affectedRows) return res.status(404).json({ error: 'Student not found.' });
    const [rows] = await pool.execute(
      `SELECT id, full_name, email, phone, gender, course, department,
              college_name, state, city, created_at
       FROM students WHERE id = ?`,
      [studentId]
    );
    res.json({ message: 'Student updated successfully.', student: rows[0] });
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') return res.status(409).json({ error: 'This email address is already registered.' });
    next(error);
  }
}

async function deleteStudent(req, res, next) {
  try {
    const [result] = await pool.execute('DELETE FROM students WHERE id = ?', [Number(req.params.id)]);
    if (!result.affectedRows) return res.status(404).json({ error: 'Student not found.' });
    res.json({ message: 'Student deleted successfully.' });
  } catch (error) {
    next(error);
  }
}

module.exports = { health, listStudents, getStudent, createStudent, updateStudent, deleteStudent };
