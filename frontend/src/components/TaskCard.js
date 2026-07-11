import React from 'react';

const statusColors = {
  'To Do': '#e0e0e0',
  'In Progress': '#ffd54f',
  'Done': '#81c784',
};

const TaskCard = ({ task, onEdit, onDelete, onStatusChange }) => {
  return (
    <div className="task-card">
      <div className="task-card-header">
        <h3>{task.title}</h3>
        <span
          className="task-status-badge"
          style={{ backgroundColor: statusColors[task.status] }}
        >
          {task.status}
        </span>
      </div>
      {task.description && <p className="task-description">{task.description}</p>}
      <div className="task-meta">
        {task.priority && <span className={`priority priority-${task.priority.toLowerCase()}`}>{task.priority} priority</span>}
        {task.dueDate && (
          <span className="due-date">
            Due: {new Date(task.dueDate).toLocaleDateString()}
          </span>
        )}
      </div>
      <div className="task-actions">
        <select
          value={task.status}
          onChange={(e) => onStatusChange(task._id, e.target.value)}
        >
          <option value="To Do">To Do</option>
          <option value="In Progress">In Progress</option>
          <option value="Done">Done</option>
        </select>
        <button className="btn btn-small" onClick={() => onEdit(task)}>Edit</button>
        <button className="btn btn-small btn-danger" onClick={() => onDelete(task._id)}>Delete</button>
      </div>
    </div>
  );
};

export default TaskCard;
