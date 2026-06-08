import { useState, useEffect } from 'react';
import API from './services/api';
import StudentForm from './components/StudentForm';
import StudentList from './components/StudentList';
import SearchBar from './components/SearchBar';
import './App.css';

function App() {
  const [students, setStudents] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [toast, setToast] = useState(null);

  // Show status toasts
  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 3000);
  };

  // Fetch all students from backend
  const loadStudents = () => {
    API.get('/students')
      .then((res) => {
        setStudents(res.data);
      })
      .catch((err) => {
        console.error('Error fetching students:', err);
        showToast('Error loading student records from server.', 'error');
      });
  };

  // Run on mount
  useEffect(() => {
    loadStudents();
  }, []);

  // ADD Student
  const addStudent = (newStudent) => {
    API.post('/students', newStudent)
      .then((res) => {
        // Reload list from server
        loadStudents();
        showToast('Student record added successfully!');
      })
      .catch((err) => {
        console.error('Error adding student:', err);
        showToast('Failed to add student record.', 'error');
      });
  };

  // UPDATE Student (Enhanced CRUD)
  const updateStudent = (id, updatedData) => {
    API.put(`/students/${id}`, updatedData)
      .then((res) => {
        loadStudents();
        showToast('Student record updated successfully!');
      })
      .catch((err) => {
        console.error('Error updating student:', err);
        showToast('Failed to update student record.', 'error');
      });
  };

  // DELETE Student (Enhanced CRUD)
  const deleteStudent = (id) => {
    if (window.confirm('Are you sure you want to delete this student record?')) {
      API.delete(`/students/${id}`)
        .then((res) => {
          loadStudents();
          showToast('Student record deleted successfully.', 'info');
        })
        .catch((err) => {
          console.error('Error deleting student:', err);
          showToast('Failed to delete student record.', 'error');
        });
    }
  };

  // Filter students based on search term (name or course)
  const filteredStudents = students.filter((student) => {
    const term = searchTerm.toLowerCase();
    return (
      student.name.toLowerCase().includes(term) ||
      student.course.toLowerCase().includes(term)
    );
  });

  return (
    <div className="app-container">
      {/* Toast Alert */}
      {toast && (
        <div className={`toast-notification toast-${toast.type}`}>
          {toast.message}
        </div>
      )}

      {/* Hero Header Section */}
      <header className="app-header">
        <div className="header-logo">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="36" height="36" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 10v6M2 10l10-5 10 5-10 5z"></path>
            <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"></path>
          </svg>
          <h1>EduPortal</h1>
        </div>
        <p className="header-subtitle">Student Management Dashboard</p>
      </header>

      {/* Main Grid Layout */}
      <main className="dashboard-grid">
        <div className="grid-sidebar">
          {/* Add Student Form */}
          <StudentForm addStudent={addStudent} />
        </div>
        <div className="grid-main">
          {/* Search Bar */}
          <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

          {/* Student Grid / List */}
          <StudentList
            students={filteredStudents}
            onDelete={deleteStudent}
            onUpdate={updateStudent}
          />
        </div>
      </main>

      <footer className="app-footer">
        <p>Built with React, Node.js, Express, and SQLite Database.</p>
      </footer>
    </div>
  );
}

export default App;
