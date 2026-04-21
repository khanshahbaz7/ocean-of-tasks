import React, { useState } from 'react';
import { useTasks } from '../context/TaskContext';

// We import date-fns functions here if we installed them, wait, did we install date-fns?
// I'll rewrite this to not use date-fns since I don't know if passing the user's snippet blindly will work without date-fns:
const formatDate = (dateInput) => {
  const d = new Date(dateInput);
  return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
};

const STATUS_LABELS = {
  'not_done': { label: 'Not Started', color: '#A8C8E8', dot: '#7AAACE' },
  'in_progress': { label: 'In Progress', color: '#F4C57A', dot: '#D4A050' },
  'done': { label: 'Done', color: '#A8D8A8', dot: '#68B868' },
};

const TaskItem = ({ task, onClick }) => {
  const isOverdue = task.fishSize > 1.1 && task.status !== 'done';
  const st = STATUS_LABELS[task.status] || STATUS_LABELS['not_done'];

  return (
    <div
      onClick={() => onClick(task)}
      style={{
        padding: '14px 16px',
        marginBottom: '8px',
        background: 'rgba(255,255,255,0.08)',
        border: '1px solid rgba(255,255,255,0.12)',
        borderLeft: `4px solid ${task.color}`,
        borderRadius: '14px',
        cursor: 'pointer',
        transition: 'all 0.2s',
        backdropFilter: 'blur(8px)',
      }}
      onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.14)'}
      onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.08)'}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '8px' }}>
        <p style={{
          margin: 0,
          fontSize: '14px',
          fontFamily: "'Nunito', sans-serif",
          fontWeight: 700,
          color: 'white',
          lineHeight: 1.3,
          flex: 1,
        }}>{task.title}</p>
        {isOverdue && (
          <span style={{
            fontSize: '10px',
            background: 'rgba(232,130,106,0.3)',
            color: '#F4A898',
            padding: '2px 7px',
            borderRadius: '8px',
            fontFamily: "'Nunito', sans-serif",
            fontWeight: 700,
            whiteSpace: 'nowrap',
          }}>OVERDUE</span>
        )}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '8px' }}>
        <span style={{
          display: 'flex', alignItems: 'center', gap: '4px',
          fontSize: '11px', color: st.color,
          fontFamily: "'Nunito', sans-serif", fontWeight: 600,
        }}>
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: st.dot, display: 'inline-block' }} />
          {st.label}
        </span>
        <span style={{
          fontSize: '11px',
          color: isOverdue ? '#F4A898' : 'rgba(180,220,240,0.6)',
          fontFamily: "'Nunito', sans-serif",
        }}>
          📅 {formatDate(task.deadline)}
        </span>
        {task.fishSize > 1.1 && (
          <span style={{
            fontSize: '11px', color: '#F4C57A',
            fontFamily: "'Nunito', sans-serif",
          }}>🐟 {task.fishSize.toFixed(1)}x</span>
        )}
      </div>
    </div>
  );
};

const Sidebar = ({ onTaskClick }) => {
  const { tasks, loading } = useTasks();
  const [filter, setFilter] = useState('all');
  const [isOpen, setIsOpen] = useState(true);

  const filtered = tasks.filter(t => {
    if (filter === 'all') return t.status !== 'done'; // Don't show done in default
    if (filter === 'done') return t.status === 'done';
    if (filter === 'overdue') return t.fishSize > 1.1 && t.status !== 'done';
    return t.status === filter;
  });

  const filters = [
    { key: 'all', label: 'Active', count: tasks.filter(t => t.status !== 'done').length },
    { key: 'not_done', label: 'Not Started', count: tasks.filter(t => t.status === 'not_done').length },
    { key: 'in_progress', label: 'In Porgress', count: tasks.filter(t => t.status === 'in_progress').length },
    { key: 'done', label: 'Done', count: tasks.filter(t => t.status === 'done').length },
    { key: 'overdue', label: 'Overdue', count: tasks.filter(t => t.fishSize > 1.1 && t.status !== 'done').length },
  ];

  return (
    <div style={{
      position: 'fixed',
      right: isOpen ? 0 : '-320px',
      top: '0',
      bottom: 0,
      width: '320px',
      background: 'rgba(10, 55, 80, 0.75)',
      backdropFilter: 'blur(20px)',
      borderLeft: '1px solid rgba(126,200,227,0.15)',
      display: 'flex',
      flexDirection: 'column',
      zIndex: 40,
      transition: 'right 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    }}>
      <button
        onClick={() => setIsOpen(o => !o)}
        style={{
          position: 'absolute',
          left: '-36px',
          top: '50%',
          transform: 'translateY(-50%)',
          width: '36px',
          height: '64px',
          background: 'rgba(10,55,80,0.75)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(126,200,227,0.15)',
          borderRight: 'none',
          borderRadius: '12px 0 0 12px',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '16px',
          color: 'rgba(180,220,240,0.8)',
        }}
      >
        {isOpen ? '›' : '‹'}
      </button>

      <div style={{ padding: '20px 20px 0' }}>
        <h3 style={{
          margin: '0 0 16px',
          fontFamily: "'Lora', serif",
          color: 'white',
          fontSize: '16px',
          fontWeight: 700,
        }}>Task List</h3>

        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '16px' }}>
          {filters.map(f => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              style={{
                padding: '5px 10px',
                border: '1.5px solid',
                borderColor: filter === f.key ? '#5BC4E0' : 'rgba(126,200,227,0.25)',
                borderRadius: '10px',
                background: filter === f.key ? 'rgba(91,196,224,0.2)' : 'transparent',
                color: filter === f.key ? '#A8E0F4' : 'rgba(180,220,240,0.6)',
                fontSize: '11px',
                fontFamily: "'Nunito', sans-serif",
                fontWeight: 700,
                cursor: 'pointer',
                transition: 'all 0.15s',
              }}
            >
              {f.label} {f.count > 0 && <span style={{ opacity: 0.7 }}>({f.count})</span>}
            </button>
          ))}
        </div>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '0 20px 20px' }}>
        {loading && (
          <p style={{ color: 'rgba(180,220,240,0.6)', fontFamily: "'Nunito', sans-serif", fontSize: '13px' }}>
            Loading...
          </p>
        )}
        {!loading && filtered.length === 0 && (
          <p style={{
            color: 'rgba(180,220,240,0.5)',
            fontFamily: "'Nunito', sans-serif",
            fontSize: '13px',
            textAlign: 'center',
            marginTop: '40px',
            fontStyle: 'italic',
          }}>No tasks here 🌊</p>
        )}
        {filtered.map(task => (
          <TaskItem key={task._id} task={task} onClick={onTaskClick} />
        ))}
      </div>
    </div>
  );
};

export default Sidebar;
