import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [students, setStudents] = useState([])
  const [courses, setCourses] = useState([])
  const [activeTab, setActiveTab] = useState('students')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  
  // Student form state
  const [studentForm, setStudentForm] = useState({ name: '', email: '', age: '' })
  const [editingStudent, setEditingStudent] = useState(null)
  
  // Course form state
  const [courseForm, setCourseForm] = useState({ name: '', code: '' })
  const [editingCourse, setEditingCourse] = useState(null)

  const API_URL = 'http://localhost:3000/api'

  // Fetch data
  useEffect(() => {
    fetchStudents()
    fetchCourses()
  }, [])

  const fetchStudents = async () => {
    try {
      setLoading(true)
      setError('')
      const response = await fetch(`${API_URL}/students`)
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      const data = await response.json()
      setStudents(data)
    } catch (error) {
      console.error('Error fetching students:', error)
      setError(`Failed to fetch students: ${error.message}`)
    } finally {
      setLoading(false)
    }
  }

  const fetchCourses = async () => {
    try {
      setLoading(true)
      setError('')
      const response = await fetch(`${API_URL}/courses`)
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      const data = await response.json()
      setCourses(data)
    } catch (error) {
      console.error('Error fetching courses:', error)
      setError(`Failed to fetch courses: ${error.message}`)
    } finally {
      setLoading(false)
    }
  }

  // Student operations
  const handleStudentSubmit = async (e) => {
    e.preventDefault()
    try {
      setLoading(true)
      setError('')
      
      const url = editingStudent 
        ? `${API_URL}/students/${editingStudent.id}`
        : `${API_URL}/students`
      
      const method = editingStudent ? 'PUT' : 'POST'
      
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(studentForm)
      })
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      
      setStudentForm({ name: '', email: '', age: '' })
      setEditingStudent(null)
      await fetchStudents()
    } catch (error) {
      console.error('Error saving student:', error)
      setError(`Failed to save student: ${error.message}`)
    } finally {
      setLoading(false)
    }
  }

  const editStudent = (student) => {
    setStudentForm({ name: student.name, email: student.email, age: student.age })
    setEditingStudent(student)
  }

  const deleteStudent = async (id) => {
    if (!window.confirm('Are you sure you want to delete this student?')) {
      return
    }
    
    try {
      setLoading(true)
      setError('')
      const response = await fetch(`${API_URL}/students/${id}`, { 
        method: 'DELETE' 
      })
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      
      await fetchStudents()
    } catch (error) {
      console.error('Error deleting student:', error)
      setError(`Failed to delete student: ${error.message}`)
    } finally {
      setLoading(false)
    }
  }

  // Course operations
  const handleCourseSubmit = async (e) => {
    e.preventDefault()
    try {
      setLoading(true)
      setError('')
      
      const url = editingCourse
        ? `${API_URL}/courses/${editingCourse.id}`
        : `${API_URL}/courses`
      
      const method = editingCourse ? 'PUT' : 'POST'
      
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(courseForm)
      })
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      
      setCourseForm({ name: '', code: '' })
      setEditingCourse(null)
      await fetchCourses()
    } catch (error) {
      console.error('Error saving course:', error)
      setError(`Failed to save course: ${error.message}`)
    } finally {
      setLoading(false)
    }
  }

  const editCourse = (course) => {
    setCourseForm({ name: course.name, code: course.code })
    setEditingCourse(course)
  }

  const deleteCourse = async (id) => {
    if (!window.confirm('Are you sure you want to delete this course?')) {
      return
    }
    
    try {
      setLoading(true)
      setError('')
      const response = await fetch(`${API_URL}/courses/${id}`, { 
        method: 'DELETE' 
      })
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      
      await fetchCourses()
    } catch (error) {
      console.error('Error deleting course:', error)
      setError(`Failed to delete course: ${error.message}`)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="App">
      <header>
        <h1>Student Records System</h1>
        <nav>
          <button 
            className={activeTab === 'students' ? 'active' : ''} 
            onClick={() => setActiveTab('students')}
          >
            Students
          </button>
          <button 
            className={activeTab === 'courses' ? 'active' : ''} 
            onClick={() => setActiveTab('courses')}
          >
            Courses
          </button>
        </nav>
      </header>

      <main>
        {loading && <div className="loading">Loading...</div>}
        {error && <div className="error">{error}</div>}
        
        {activeTab === 'students' && (
          <div className="section">
            <h2>Students Management</h2>
            
            <form onSubmit={handleStudentSubmit} className="form">
              <input
                type="text"
                placeholder="Name"
                value={studentForm.name}
                onChange={(e) => setStudentForm({...studentForm, name: e.target.value})}
                required
              />
              <input
                type="email"
                placeholder="Email"
                value={studentForm.email}
                onChange={(e) => setStudentForm({...studentForm, email: e.target.value})}
                required
              />
              <input
                type="number"
                placeholder="Age"
                value={studentForm.age}
                onChange={(e) => setStudentForm({...studentForm, age: e.target.value})}
              />
              <button type="submit" disabled={loading}>
                {editingStudent ? 'Update Student' : 'Add Student'}
              </button>
              {editingStudent && (
                <button type="button" onClick={() => {
                  setEditingStudent(null)
                  setStudentForm({ name: '', email: '', age: '' })
                }}>
                  Cancel
                </button>
              )}
            </form>

            <div className="list">
              {students.map(student => (
                <div key={student.id} className="item">
                  <div>
                    <strong>{student.name}</strong>
                    <p>{student.email} | Age: {student.age}</p>
                  </div>
                  <div className="actions">
                    <button onClick={() => editStudent(student)} disabled={loading}>
                      Edit
                    </button>
                    <button 
                      onClick={() => deleteStudent(student.id)} 
                      className="delete"
                      disabled={loading}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'courses' && (
          <div className="section">
            <h2>Courses Management</h2>
            
            <form onSubmit={handleCourseSubmit} className="form">
              <input
                type="text"
                placeholder="Course Name"
                value={courseForm.name}
                onChange={(e) => setCourseForm({...courseForm, name: e.target.value})}
                required
              />
              <input
                type="text"
                placeholder="Course Code"
                value={courseForm.code}
                onChange={(e) => setCourseForm({...courseForm, code: e.target.value})}
                required
              />
              <button type="submit" disabled={loading}>
                {editingCourse ? 'Update Course' : 'Add Course'}
              </button>
              {editingCourse && (
                <button type="button" onClick={() => {
                  setEditingCourse(null)
                  setCourseForm({ name: '', code: '' })
                }}>
                  Cancel
                </button>
              )}
            </form>

            <div className="list">
              {courses.map(course => (
                <div key={course.id} className="item">
                  <div>
                    <strong>{course.name}</strong>
                    <p>Code: {course.code}</p>
                  </div>
                  <div className="actions">
                    <button onClick={() => editCourse(course)} disabled={loading}>
                      Edit
                    </button>
                    <button 
                      onClick={() => deleteCourse(course.id)} 
                      className="delete"
                      disabled={loading}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

export default App