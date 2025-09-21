// Simple Student Records Server
const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// Database connection with better error handling
const db = mysql.createConnection({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

// Test database connection
db.connect((err) => {
  if (err) {
    console.error('Database connection failed:', err);
    process.exit(1);
  } else {
    console.log('Connected to MySQL database');
  }
});

// Create tables if they don't exist
const createTables = () => {
  const createStudentsTable = `
    CREATE TABLE IF NOT EXISTS students (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      email VARCHAR(255) NOT NULL UNIQUE,
      age INT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `;
  
  const createCoursesTable = `
    CREATE TABLE IF NOT EXISTS courses (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      code VARCHAR(50) NOT NULL UNIQUE,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `;
  
  db.query(createStudentsTable, (err) => {
    if (err) {
      console.error('Error creating students table:', err);
    } else {
      console.log('Students table ready');
    }
  });
  
  db.query(createCoursesTable, (err) => {
    if (err) {
      console.error('Error creating courses table:', err);
    } else {
      console.log('Courses table ready');
    }
  });
};

// Create tables on startup
createTables();

// STUDENTS
// Get all students
app.get('/api/students', (req, res) => {
  console.log('GET /api/students called');
  db.query('SELECT * FROM students ORDER BY created_at DESC', (err, results) => {
    if (err) {
      console.error('Error fetching students:', err);
      return res.status(500).json({ 
        error: 'Failed to fetch students',
        details: err.message 
      });
    }
    console.log(`Found ${results.length} students`);
    res.json(results);
  });
});

// Add student
app.post('/api/students', (req, res) => {
  console.log('POST /api/students called with data:', req.body);
  
  const { name, email, age } = req.body;
  
  // Validate input
  if (!name || !email) {
    return res.status(400).json({ 
      error: 'Name and email are required' 
    });
  }
  
  // Convert age to number or null
  const studentAge = age && age !== '' ? parseInt(age) : null;
  
  db.query(
    'INSERT INTO students (name, email, age) VALUES (?, ?, ?)',
    [name, email, studentAge], 
    (err, result) => {
      if (err) {
        console.error('Error inserting student:', err);
        if (err.code === 'ER_DUP_ENTRY') {
          return res.status(400).json({ 
            error: 'Email already exists' 
          });
        }
        return res.status(500).json({ 
          error: 'Failed to add student',
          details: err.message 
        });
      }
      
      const newStudent = {
        id: result.insertId,
        name,
        email,
        age: studentAge
      };
      
      console.log('Student added successfully:', newStudent);
      res.status(201).json(newStudent);
    }
  );
});

// Update student
app.put('/api/students/:id', (req, res) => {
  console.log(`PUT /api/students/${req.params.id} called with data:`, req.body);
  
  const { name, email, age } = req.body;
  const studentId = parseInt(req.params.id);
  
  // Validate input
  if (!name || !email) {
    return res.status(400).json({ 
      error: 'Name and email are required' 
    });
  }
  
  if (isNaN(studentId)) {
    return res.status(400).json({ 
      error: 'Invalid student ID' 
    });
  }
  
  // Convert age to number or null
  const studentAge = age && age !== '' ? parseInt(age) : null;
  
  db.query(
    'UPDATE students SET name=?, email=?, age=? WHERE id=?',
    [name, email, studentAge, studentId], 
    (err, result) => {
      if (err) {
        console.error('Error updating student:', err);
        if (err.code === 'ER_DUP_ENTRY') {
          return res.status(400).json({ 
            error: 'Email already exists' 
          });
        }
        return res.status(500).json({ 
          error: 'Failed to update student',
          details: err.message 
        });
      }
      
      if (result.affectedRows === 0) {
        return res.status(404).json({ 
          error: 'Student not found' 
        });
      }
      
      console.log('Student updated successfully');
      res.json({ message: 'Student updated successfully' });
    }
  );
});

// Delete student
app.delete('/api/students/:id', (req, res) => {
  console.log(`DELETE /api/students/${req.params.id} called`);
  
  const studentId = parseInt(req.params.id);
  
  if (isNaN(studentId)) {
    return res.status(400).json({ 
      error: 'Invalid student ID' 
    });
  }
  
  db.query('DELETE FROM students WHERE id=?', [studentId], (err, result) => {
    if (err) {
      console.error('Error deleting student:', err);
      return res.status(500).json({ 
        error: 'Failed to delete student',
        details: err.message 
      });
    }
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ 
        error: 'Student not found' 
      });
    }
    
    console.log('Student deleted successfully');
    res.json({ message: 'Student deleted successfully' });
  });
});

// COURSES
// Get all courses
app.get('/api/courses', (req, res) => {
  console.log('GET /api/courses called');
  db.query('SELECT * FROM courses ORDER BY created_at DESC', (err, results) => {
    if (err) {
      console.error('Error fetching courses:', err);
      return res.status(500).json({ 
        error: 'Failed to fetch courses',
        details: err.message 
      });
    }
    console.log(`Found ${results.length} courses`);
    res.json(results);
  });
});

// Add course
app.post('/api/courses', (req, res) => {
  console.log('POST /api/courses called with data:', req.body);
  
  const { name, code } = req.body;
  
  // Validate input
  if (!name || !code) {
    return res.status(400).json({ 
      error: 'Course name and code are required' 
    });
  }
  
  db.query(
    'INSERT INTO courses (name, code) VALUES (?, ?)',
    [name, code], 
    (err, result) => {
      if (err) {
        console.error('Error inserting course:', err);
        if (err.code === 'ER_DUP_ENTRY') {
          return res.status(400).json({ 
            error: 'Course code already exists' 
          });
        }
        return res.status(500).json({ 
          error: 'Failed to add course',
          details: err.message 
        });
      }
      
      const newCourse = {
        id: result.insertId,
        name,
        code
      };
      
      console.log('Course added successfully:', newCourse);
      res.status(201).json(newCourse);
    }
  );
});

// Update course
app.put('/api/courses/:id', (req, res) => {
  console.log(`PUT /api/courses/${req.params.id} called with data:`, req.body);
  
  const { name, code } = req.body;
  const courseId = parseInt(req.params.id);
  
  // Validate input
  if (!name || !code) {
    return res.status(400).json({ 
      error: 'Course name and code are required' 
    });
  }
  
  if (isNaN(courseId)) {
    return res.status(400).json({ 
      error: 'Invalid course ID' 
    });
  }
  
  db.query(
    'UPDATE courses SET name=?, code=? WHERE id=?',
    [name, code, courseId], 
    (err, result) => {
      if (err) {
        console.error('Error updating course:', err);
        if (err.code === 'ER_DUP_ENTRY') {
          return res.status(400).json({ 
            error: 'Course code already exists' 
          });
        }
        return res.status(500).json({ 
          error: 'Failed to update course',
          details: err.message 
        });
      }
      
      if (result.affectedRows === 0) {
        return res.status(404).json({ 
          error: 'Course not found' 
        });
      }
      
      console.log('Course updated successfully');
      res.json({ message: 'Course updated successfully' });
    }
  );
});

// Delete course
app.delete('/api/courses/:id', (req, res) => {
  console.log(`DELETE /api/courses/${req.params.id} called`);
  
  const courseId = parseInt(req.params.id);
  
  if (isNaN(courseId)) {
    return res.status(400).json({ 
      error: 'Invalid course ID' 
    });
  }
  
  db.query('DELETE FROM courses WHERE id=?', [courseId], (err, result) => {
    if (err) {
      console.error('Error deleting course:', err);
      return res.status(500).json({ 
        error: 'Failed to delete course',
        details: err.message 
      });
    }
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ 
        error: 'Course not found' 
      });
    }
    
    console.log('Course deleted successfully');
    res.json({ message: 'Course deleted successfully' });
  });
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    database: 'Connected'
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ 
    error: 'Internal server error',
    message: err.message 
  });
});

// Handle 404
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/api/health`);
});