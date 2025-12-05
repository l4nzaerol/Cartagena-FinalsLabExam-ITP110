import dayjs from 'dayjs';
import type { Task } from '../store/types';

type Props = {
  tasks: Task[];
  onEdit: (task: Task) => void | Promise<void>;
  onDelete: (task: Task) => void | Promise<void>;
  onToggle: (task: Task) => void | Promise<void>;
};

const categoryLabels: Record<Task['category'], string> = {
  serving: 'Serving',
  spiking: 'Spiking',
  blocking: 'Blocking',
  setting: 'Setting',
  defense: 'Defense',
};

const categoryIcons: Record<Task['category'], string> = {
  serving: '🎾',
  spiking: '⚡',
  blocking: '🛡️',
  setting: '🎯',
  defense: '🏃',
};

const TaskList = ({ tasks, onEdit, onDelete, onToggle }: Props) => {
  if (!tasks.length) {
    return (
      <div className="task-display-empty">
        <div className="task-display-empty-content">
          <div className="task-display-empty-icon">🏐</div>
          <h3>No active tasks</h3>
          <p>Create your first training task to get started</p>
        </div>
      </div>
    );
  }

  return (
    <div className="task-display-grid">
      {tasks.map((task) => (
        <div key={task._id} className="task-display-card">
          <div className="task-display-card-header">
            <div className="task-display-category-badge">
              <span className="task-display-icon">{categoryIcons[task.category]}</span>
              <span>{categoryLabels[task.category]}</span>
            </div>
            <div className={`task-display-intensity-dot task-intensity-${task.intensity}`}></div>
          </div>
          
          <div className="task-display-card-body">
            <h3 className="task-display-title">{task.title}</h3>
            {task.description && (
              <p className="task-display-description">{task.description}</p>
            )}
            {task.dueDate && (
              <div className="task-display-date">
                📅 {dayjs(task.dueDate).format('MMM D, YYYY')}
              </div>
            )}
          </div>
          
          <div className="task-display-card-actions">
            <button 
              className="task-display-action task-display-complete"
              onClick={() => onToggle(task)}
              title={task.completed ? 'Mark active' : 'Complete'}
            >
              {task.completed ? '✓ Done' : 'Mark Done'}
            </button>
            <div className="task-display-action-group">
              <button 
                className="task-display-action task-display-edit"
                onClick={() => onEdit(task)}
                title="Edit"
              >
                Edit
              </button>
              <button 
                className="task-display-action task-display-delete"
                onClick={() => onDelete(task)}
                title="Delete"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TaskList;
