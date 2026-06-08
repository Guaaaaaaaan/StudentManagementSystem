import { useState } from 'react';

function StudentForm({ addStudent }) {
  const [name, setName] = useState('');
  const [course, setCourse] = useState('');
  const [error, setError] = useState('');

  const submitForm = (e) => {
    e.preventDefault();
    if (!name.trim() || !course.trim()) {
      setError('Please fill in both name and course fields.');
      return;
    }
    setError('');
    addStudent({ name: name.trim(), course: course.trim() });
    setName('');
    setCourse('');
  };

  return (
    <div className="form-container">
      <h2 className="section-title">Add New Student</h2>
      {error && <div className="alert-error">{error}</div>}
      
      <form onSubmit={submitForm} className="student-form">
        <div className="form-group">
          <label htmlFor="name-input">Student Name</label>
          <div className="input-wrapper">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="input-icon">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
              <circle cx="12" cy="7" r="4"></circle>
            </svg>
            <input
              id="name-input"
              type="text"
              placeholder="e.g. John Smith"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="course-input">Enrolled Course</label>
          <div className="input-wrapper">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="input-icon">
              <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
              <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
            </svg>
            <input
              id="course-input"
              type="text"
              placeholder="e.g. Diploma in IT"
              value={course}
              onChange={(e) => setCourse(e.target.value)}
            />
          </div>
        </div>

        <button type="submit" className="btn btn-submit">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
          </svg>
          Add Student
        </button>
      </form>
    </div>
  );
}

export default StudentForm;
