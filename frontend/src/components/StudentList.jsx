import StudentCard from './StudentCard';

function StudentList({ students, onDelete, onUpdate }) {
  if (students.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
            <circle cx="9" cy="7" r="4"></circle>
            <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
            <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
          </svg>
        </div>
        <h3>No Student Records</h3>
        <p>No student records were found matching your search. Create a new record using the form to get started!</p>
      </div>
    );
  }

  return (
    <div className="student-grid-container">
      <h2 className="section-title">
        Registered Students <span className="student-count-badge">{students.length}</span>
      </h2>
      <div className="student-grid">
        {students.map((student) => (
          <StudentCard
            key={student.id}
            student={student}
            onDelete={onDelete}
            onUpdate={onUpdate}
          />
        ))}
      </div>
    </div>
  );
}

export default StudentList;
