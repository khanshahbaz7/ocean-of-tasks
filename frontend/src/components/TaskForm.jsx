import React, { useState } from 'react';

// Help parse the date for datetime-local safely in local timezone
const formatDateForInput = (dateString) => {
  if (!dateString) return '';
  const date = new Date(dateString);
  const offset = date.getTimezoneOffset() * 60000;
  const localISOTime = (new Date(date - offset)).toISOString().slice(0,16);
  return localISOTime;
};

const TaskForm = ({ initialTask, onClose, onSubmit, onDelete }) => {
  const [title, setTitle] = useState(initialTask?.title || '');
  const [description, setDescription] = useState(initialTask?.description || '');
  const [deadline, setDeadline] = useState(formatDateForInput(initialTask?.deadline) || '');
  const [status, setStatus] = useState(initialTask?.status || 'not_done');
  
  // Array of harmonious colors for our fishes
  const colorProfiles = ['#ff6b6b', '#feca57', '#48dbfb', '#ff9f43', '#1dd1a1', '#a29bfe'];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !deadline) return;

    if (initialTask) {
       // Updating existing task
       onSubmit({ ...initialTask, title, description, deadline, status });
    } else {
       // Creating new task, picking random color
       const randomColor = colorProfiles[Math.floor(Math.random() * colorProfiles.length)];
       onSubmit({
         title,
         description,
         deadline,
         status: 'not_done',
         colorProfile: randomColor
       });
    }
  };

  return (
    <div style={overlayStyle} className="fade-in">
      <div style={modalStyle} className="glass-panel">
        <h2 style={{ marginBottom: '20px' }}>{initialTask ? 'Task Details' : 'Create New Task'}</h2>
        
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input 
            type="text" 
            placeholder="Task Title (e.g., Buy groceries)" 
            className="input-glass"
            value={title}
            onChange={e => setTitle(e.target.value)}
            required
          />
          
          <textarea 
            placeholder="Task Description (Optional)" 
            className="input-glass"
            style={{ resize: 'vertical', minHeight: '80px' }}
            value={description}
            onChange={e => setDescription(e.target.value)}
          />
          
          <div className="flex flex-col gap-2">
            <label style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.8)' }}>Deadline</label>
            <input 
              type="datetime-local" 
              className="input-glass"
              value={deadline}
              onChange={e => setDeadline(e.target.value)}
              required
            />
          </div>

          {initialTask && (
             <div className="flex flex-col gap-2">
               <label style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.8)' }}>Status</label>
               <select className="input-glass" style={{ cursor: 'pointer' }} value={status} onChange={e => setStatus(e.target.value)}>
                  <option value="not_done" style={{ color: 'black' }}>Not Started</option>
                  <option value="in_progress" style={{ color: 'black' }}>In Progress</option>
                  <option value="done" style={{ color: 'black' }}>Done / Release!</option>
               </select>
             </div>
          )}

          <div className="flex justify-between items-center" style={{ marginTop: '10px' }}>
            {initialTask && onDelete && (
               <button type="button" className="action-btn delete-btn" style={{ width: 'auto', padding: '10px 16px' }} onClick={() => onDelete(initialTask._id)}>
                 Delete
               </button>
            )}
            <div style={{ marginLeft: 'auto', display: 'flex', gap: '8px' }}>
              <button type="button" className="btn-coral btn-primary" onClick={onClose} style={{ padding: '10px 20px', borderRadius:'12px' }}>
                Cancel
              </button>
              <button type="submit" className="btn-primary">
                {initialTask ? 'Save Changes' : 'Release Fish'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

const overlayStyle = {
  position: 'fixed',
  top: 0, left: 0, right: 0, bottom: 0,
  backgroundColor: 'rgba(0, 0, 0, 0.4)',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  zIndex: 200,
};

const modalStyle = {
  width: '90%',
  maxWidth: '450px',
  padding: '30px',
};

export default TaskForm;
