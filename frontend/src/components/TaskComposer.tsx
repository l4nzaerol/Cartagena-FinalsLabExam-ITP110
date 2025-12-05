import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import dayjs from 'dayjs';
import type { Task } from '../store/types';

type Props = {
  initialTask?: Task | null;
  onSubmit: (payload: Partial<Task>) => Promise<void>;
  onCancel?: () => void;
};

type TaskForm = {
  title: string;
  description: string;
  category: Task['category'];
  intensity: Task['intensity'];
  dueDate: string;
};

const defaultForm: TaskForm = {
  title: '',
  description: '',
  category: 'serving',
  intensity: 'medium',
  dueDate: '',
};

const TaskComposer = ({ initialTask = null, onSubmit, onCancel }: Props) => {
  const [form, setForm] = useState<TaskForm>({ ...defaultForm });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (initialTask) {
      setForm({
        title: initialTask.title,
        description: initialTask.description || '',
        category: initialTask.category,
        intensity: initialTask.intensity,
        dueDate: initialTask.dueDate ? dayjs(initialTask.dueDate).format('YYYY-MM-DD') : '',
      });
    } else {
      setForm({ ...defaultForm });
    }
  }, [initialTask]);

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = event.target;
    setForm((prev) => {
      if (name === 'category') {
        return { ...prev, category: value as Task['category'] };
      }
      if (name === 'intensity') {
        return { ...prev, intensity: value as Task['intensity'] };
      }
      return { ...prev, [name]: value } as TaskForm;
    });
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (submitting) return;
    
    setSubmitting(true);
    try {
      await onSubmit({
        ...form,
        dueDate: form.dueDate ? new Date(form.dueDate).toISOString() : undefined,
      });
      if (!initialTask) {
        setForm({ ...defaultForm });
      }
    } catch (error) {
      console.error('Task submission error:', error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="task-creator-floating">
      <div className="task-creator-icon">+</div>
      <form onSubmit={handleSubmit} className="task-creator-form">
        <input
          required
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="What do you want to practice?"
          className="task-creator-title"
        />
        
        <div className="task-creator-options">
          <select 
            name="category" 
            value={form.category} 
            onChange={handleChange}
            className="task-creator-option"
          >
            <option value="serving">Serving</option>
            <option value="spiking">Spiking</option>
            <option value="blocking">Blocking</option>
            <option value="setting">Setting</option>
            <option value="defense">Defense</option>
          </select>
          
          <select 
            name="intensity" 
            value={form.intensity} 
            onChange={handleChange}
            className="task-creator-option"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
          
          <input
            type="date"
            name="dueDate"
            value={form.dueDate}
            onChange={handleChange}
            className="task-creator-option"
          />
        </div>
        
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          rows={2}
          placeholder="Notes (optional)"
          className="task-creator-notes"
        />
        
        <button 
          className="task-creator-submit-btn" 
          type="submit" 
          disabled={submitting}
        >
          {submitting ? 'Adding...' : initialTask ? 'Update' : 'Add'}
        </button>
      </form>
    </div>
  );
};

export default TaskComposer;
