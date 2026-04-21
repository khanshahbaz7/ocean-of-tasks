import React, { createContext, useState, useEffect, useContext } from 'react';

const TaskContext = createContext();

export const useTasks = () => useContext(TaskContext);

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);
  const [leavingFish, setLeavingFish] = useState([]);
  const [loading, setLoading] = useState(true);

  const API_URL = 'http://localhost:5000/api/tasks';

  useEffect(() => {
    fetchTasks();
  }, []);

  const prepareTasks = (data) => {
    const now = new Date();
    return data.map(task => {
      const created = new Date(task.createdAt);
      const deadline = new Date(task.deadline);
      const totalDuration = deadline.getTime() - created.getTime();
      const timeElapsed = now.getTime() - created.getTime();
      
      let fishSize = 1;
      if (task.status !== 'done') {
        if (now > deadline) fishSize = 2.5; // Huge when over deadline
        else {
          const ratio = Math.max(0, timeElapsed / totalDuration);
          fishSize = 1 + ratio * 1.0;
        }
      }
      
      // The user's code relies on color profile mappings or exact colors
      // we'll map colorProfile string to an actual color if it's not a hex code.
      // Although we generated hex codes dynamically!
      return { 
        ...task, 
        fishSize,
        color: task.colorProfile || '#48dbfb' // Map color profile properly
      };
    });
  };

  const fetchTasks = async () => {
    try {
      const response = await fetch(API_URL);
      const data = await response.json();
      setTasks(prepareTasks(data));
    } catch (error) {
      console.error('Error fetching tasks:', error);
    } finally {
      setLoading(false);
    }
  };

  const addTask = async (taskData) => {
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(taskData)
      });
      const newTask = await response.json();
      setTasks(prev => prepareTasks([newTask, ...prev]));
    } catch (error) {
      console.error('Error creating task:', error);
    }
  };

  const updateTaskStatus = async (taskId, updateData) => {
    try {
      // If passing a full object, use it. If passing just a string, it's just the status.
      const payload = typeof updateData === 'string' ? { status: updateData } : updateData;
      const newStatus = payload.status;
      
      const response = await fetch(`${API_URL}/${taskId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const updatedTask = await response.json();
      
      if (newStatus === 'done') {
        setLeavingFish(prev => [...prev, taskId]);
        setTimeout(() => {
          // After returning animation, we just update state and remove from leaving!
          setTasks(prev => prepareTasks(prev.map(t => t._id === taskId ? updatedTask : t)));
          setLeavingFish(prev => prev.filter(id => id !== taskId));
        }, 2800); 
      } else {
         setTasks(prev => prepareTasks(prev.map(t => t._id === taskId ? updatedTask : t)));
      }
    } catch (error) {
      console.error('Error updating task:', error);
    }
  };

  const deleteTask = async (taskId) => {
    try {
      await fetch(`${API_URL}/${taskId}`, { method: 'DELETE' });
      setTasks(prev => prev.filter(t => t._id !== taskId));
    } catch (error) {
      console.error('Error deleting task:', error);
    }
  };

  return (
    <TaskContext.Provider value={{ tasks, loading, leavingFish, addTask, updateTaskStatus, deleteTask }}>
      {children}
    </TaskContext.Provider>
  );
};
