import { FaTrash, FaPen, FaCheck, FaTimes } from 'react-icons/fa';
import './TaskCard.css';

export default function TaskCard({ task, onEdit, onToggle, onDelete }) {
  return (
    <div className={`task-card ${task.completed ? 'is-completed' : 'is-pending'}`}>
      <div className="task-row">
        {/* STATUS DETAILS STARTS HERE */}
        <div className="task-details">
          <div className="task-title">{task.title}</div>
          {task.description ? <div className="task-desc">{task.description}</div> : null}
          <div className="task-meta">
            {task.completed ? 'Completed ✓' : 'Pending ·'}
          </div>
        </div>

        <div className="task-actions">
          <button
            onClick={onEdit}
            title="Edit"
            className="icon-button edit"
            onMouseEnter={(e) => {
              const svg = e.currentTarget.querySelector('svg');
              if (svg) svg.style.filter = 'drop-shadow(0 0 6px rgba(109,40,217,.55))';
            }}
            onMouseLeave={(e) => {
              const svg = e.currentTarget.querySelector('svg');
              if (svg) svg.style.filter = 'none';
            }}
          >
            <FaPen size={18} color="#6d28d9" />
          </button>

          <button
            onClick={onToggle}
            title={task.completed ? 'Mark as not done' : 'Mark complete'}
            aria-label={task.completed ? 'Mark as not done' : 'Mark complete'}
            className="icon-button toggle"
            onMouseEnter={(e) => {
              const svg = e.currentTarget.querySelector('svg');
              if (svg) {
                svg.style.filter = task.completed
                  ? 'drop-shadow(0 0 6px rgba(107,114,128,.45))'
                  : 'drop-shadow(0 0 6px rgba(16,185,129,.55))';
              }
            }}
            onMouseLeave={(e) => {
              const svg = e.currentTarget.querySelector('svg');
              if (svg) svg.style.filter = 'none';
            }}
          >
            {task.completed
              ? <FaTimes size={20} color="#6b7280" />
              : <FaCheck size={20} color="#059669" />
            }
          </button>

          <button
            className="icon-button delete"
            onClick={onDelete}
            title="Delete"
            onMouseEnter={(e) => {
              const svg = e.currentTarget.querySelector('svg');
              if (svg) svg.style.filter = 'drop-shadow(0 0 6px rgba(255,0,0,.45))';
            }}
            onMouseLeave={(e) => {
              const svg = e.currentTarget.querySelector('svg');
              if (svg) svg.style.filter = 'none';
            }}
          >
            <FaTrash size={18} color="red" />
          </button>
        </div>
      </div>
    </div>
  );
}