import { useEffect, useMemo, useState } from 'react';
import PageShell from '../components/PageShell';
import TaskComposer from '../components/TaskComposer';
import TaskList from '../components/TaskList';
import Modal from '../components/Modal';
import useTaskStore from '../store/useTaskStore';
import useAuthStore from '../store/useAuthStore';
import type { Task } from '../store/types';
import { initSocket } from '../utils/socket';

type Filter = 'all' | 'serving' | 'spiking' | 'blocking' | 'setting' | 'defense';

const filters: { label: string; value: Filter }[] = [
  { label: 'All', value: 'all' },
  { label: 'Serving', value: 'serving' },
  { label: 'Spiking', value: 'spiking' },
  { label: 'Blocking', value: 'blocking' },
  { label: 'Setting', value: 'setting' },
  { label: 'Defense', value: 'defense' },
];

const DashboardPage = () => {
  const { user } = useAuthStore();
  const [editing, setEditing] = useState<Task | null>(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Task | null>(null);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const {
    tasks,
    fetchTasks,
    hydrateFromCache,
    createTask,
    updateTask,
    deleteTask,
    toggleComplete,
    filter,
    setFilter,
    setTasksFromSocket,
  } = useTaskStore();

  useEffect(() => {
    hydrateFromCache();
    fetchTasks().catch(() => {
      // offline fallback uses cached records
    });
  }, [fetchTasks, hydrateFromCache]);

  useEffect(() => {
    const socket = initSocket();
    if (user) {
      socket.emit('join', user.id);
    }
    socket.on('tasks:update', setTasksFromSocket);
    return () => {
      socket.off('tasks:update', setTasksFromSocket);
    };
  }, [user, setTasksFromSocket]);

  const visibleTasks = useMemo(() => {
    if (filter === 'all') return tasks;
    return tasks.filter((task) => task.category === filter);
  }, [tasks, filter]);

  const active = visibleTasks.filter((task) => !task.completed);

  return (
    <PageShell>
      <div className="dashboard-layout">
        <TaskComposer
          onSubmit={async (payload) => {
            try {
              await createTask(payload);
            } catch (error: any) {
              console.error('Failed to create task:', error);
              const errorMessage = error?.response?.data?.errors?.[0]?.msg || 
                                  error?.response?.data?.message || 
                                  'Failed to create task. Please try again.';
              alert(errorMessage);
            }
          }}
        />
        
        <div className="tasks-section">
          <div className="tasks-filters">
            {filters.map((f) => (
              <button
                key={f.value}
                className={`task-filter-btn ${filter === f.value ? 'active' : ''}`}
                onClick={() => setFilter(f.value)}
              >
                {f.label}
              </button>
            ))}
          </div>
          
          <div className="tasks-content">
            <TaskList
              tasks={active}
              onEdit={(task) => {
                setEditing(task);
                setShowEditModal(true);
              }}
              onDelete={(task) => {
                setDeleteTarget(task);
                setDeleteModalOpen(true);
              }}
              onToggle={(task) => toggleComplete(task._id, !task.completed)}
            />
          </div>
        </div>
      </div>
      {showEditModal && editing && (
        <Modal
          onClose={() => {
            setShowEditModal(false);
            setEditing(null);
          }}
        >
          <h2 style={{ marginTop: 0 }}>Edit Task</h2>
          <TaskComposer
            initialTask={editing}
            onSubmit={async (payload) => {
              await updateTask(editing._id, payload);
              setShowEditModal(false);
              setEditing(null);
            }}
            onCancel={() => {
              setShowEditModal(false);
              setEditing(null);
            }}
          />
        </Modal>
      )}
      {deleteModalOpen && deleteTarget && (
        <Modal
          onClose={() => {
            setDeleteModalOpen(false);
            setDeleteTarget(null);
          }}
        >
          <h2 style={{ marginTop: 0 }}>Delete Task</h2>
          <p>Are you sure you want to delete “{deleteTarget.title}”?</p>
          <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem', justifyContent: 'flex-end' }}>
            <button className="ghost-btn" onClick={() => {
              setDeleteModalOpen(false);
              setDeleteTarget(null);
            }}>
              Cancel
            </button>
            <button
              className="primary-btn"
              style={{ background: '#ef4444', boxShadow: '0 12px 22px rgba(239,68,68,0.35)' }}
              onClick={async () => {
                await deleteTask(deleteTarget._id);
                setDeleteModalOpen(false);
                setDeleteTarget(null);
              }}
            >
              Delete
            </button>
          </div>
        </Modal>
      )}
    </PageShell>
  );
};

export default DashboardPage;

