import React, { useState } from 'react';
import TaskForm from './components/TaskForm';
import OceanCanvas from './components/OceanCanvas';
import Sidebar from './components/Sidebar';
import { TaskProvider, useTasks } from './context/TaskContext';

function AppContent() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const { addTask, updateTaskStatus, deleteTask } = useTasks();

  const handleTaskAction = (task) => {
    // Open the modal to edit the task details
    setEditingTask(task);
  };

  const handleFormSubmit = async (data) => {
    if (editingTask) {
      await updateTaskStatus(data._id, data);
    } else {
      await addTask(data);
    }
    setIsFormOpen(false);
    setEditingTask(null);
  };

  const handleDeleteTask = async (taskId) => {
    await deleteTask(taskId);
    setIsFormOpen(false);
    setEditingTask(null);
  };

  return (
    <div className="app-container">
      {/* Header Controls */}
      <header style={headerStyle} className="glass-panel fade-in">
        <h1 style={{ margin: 0, fontWeight: 700, letterSpacing: '1px' }}>Deep Sea Tasks</h1>
        <button className="btn-primary" onClick={() => setIsFormOpen(true)}>
          + Add New Task
        </button>
      </header>

      {/* Main visual canvas where fishes swim */}
      <OceanCanvas onFishClick={handleTaskAction} />

      {/* Sidebar Overview */}
      <Sidebar onTaskClick={handleTaskAction} />

      {/* Floating Task Form */}
      {(isFormOpen || editingTask) && (
        <TaskForm 
          initialTask={editingTask}
          onClose={() => {
            setIsFormOpen(false);
            setEditingTask(null);
          }} 
          onSubmit={handleFormSubmit}
          onDelete={handleDeleteTask}
        />
      )}
    </div>
  );
}

function App() {
  return (
    <TaskProvider>
      <AppContent />
    </TaskProvider>
  );
}

const headerStyle = {
  position: 'fixed',
  top: '10px',
  left: '10px', // Floats neatly on the top left
  display: 'flex',
  gap: '24px',
  alignItems: 'center',
  padding: '16px 24px',
  zIndex: 100,
  borderRadius: '24px', // Giving it a nice pill shape
};

export default App;
