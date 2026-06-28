import { Trash2, Edit } from 'lucide-react';

const TaskItem = ({ task, onEdit, onDelete }) => {
  const getStatusClass = (status) => {
    switch (status) {
      case 'Completed': return 'completed';
      case 'In Progress': return 'in-progress';
      default: return 'pending';
    }
  };

  return (
    <div className="glass-panel task-card">
      <div className="task-header">
        <h3 className="task-title">{task.title}</h3>
      </div>
      
      <div className="task-meta">
        <span className={`badge ${getStatusClass(task.status)}`}>
          {task.status}
        </span>
        <span className={`badge ${task.priority.toLowerCase()}`}>
          {task.priority} Priority
        </span>
      </div>

      <p className="task-desc">
        {task.description || 'No description provided.'}
      </p>

      <div className="task-actions">
        <button className="btn btn-edit" onClick={() => onEdit(task)}>
          <Edit size={16} /> Edit
        </button>
        <button className="btn btn-danger" onClick={() => onDelete(task._id)}>
          <Trash2 size={16} /> Delete
        </button>
      </div>
    </div>
  );
};

export default TaskItem;
