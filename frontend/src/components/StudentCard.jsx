import { useState } from 'react';

function StudentCard({ student, onDelete, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(student.name);
  const [editCourse, setEditCourse] = useState(student.course);
  const [error, setError] = useState('');

  const handleSave = () => {
    if (!editName.trim() || !editCourse.trim()) {
      setError('Both fields are required');
      return;
    }
    setError('');
    onUpdate(student.id, { name: editName, course: editCourse });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditName(student.name);
    setEditCourse(student.course);
    setError('');
    setIsEditing(false);
  };

  return (
    <div className={`card ${isEditing ? 'editing' : ''}`}>
      {isEditing ? (
        <div className="card-edit-form">
          <h4>Edit Student Profile</h4>
          {error && <span className="error-text">{error}</span>}
          
          <div className="input-group">
            <label>Name</label>
            <input
              type="text"
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              placeholder="Student Name"
            />
          </div>

          <div className="input-group">
            <label>Course</label>
            <input
              type="text"
              value={editCourse}
              onChange={(e) => setEditCourse(e.target.value)}
              placeholder="Course Name"
            />
          </div>

          <div className="card-actions">
            <button className="btn btn-save" onClick={handleSave}>
              Save
            </button>
            <button className="btn btn-cancel" onClick={handleCancel}>
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <div className="card-display">
          <div className="card-avatar">
            {student.name.charAt(0).toUpperCase()}
          </div>
          <div className="card-details">
            <h3 className="student-name">{student.name}</h3>
            <p className="student-course">{student.course}</p>
          </div>
          <div className="card-actions">
            <button className="btn-icon btn-edit" onClick={() => setIsEditing(true)} title="Edit Student">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                <path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4z"></path>
              </svg>
            </button>
            <button className="btn-icon btn-delete" onClick={() => onDelete(student.id)} title="Delete Student">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="3 6 5 6 21 6"></polyline>
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                <line x1="10" y1="11" x2="10" y2="17"></line>
                <line x1="14" y1="11" x2="14" y2="17"></line>
              </svg>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default StudentCard;
