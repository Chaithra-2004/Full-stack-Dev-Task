import { useState, useEffect } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { fetchTasks, createTask, updateTask, deleteTask } from './services/api';
import TaskForm from './components/TaskForm';
import TaskItem from './components/TaskItem';

function App() {
  const [tasks, setTasks] = useState([]);
  const [editingTask, setEditingTask] = useState(null);
  const [filters, setFilters] = useState({ status: '', priority: '', sort: 'newest' });
  const [loading, setLoading] = useState(true);

  const loadTasks = async () => {
    try {
      setLoading(true);
      const { data } = await fetchTasks(filters);
      setTasks(data);
    } catch (error) {
      toast.error('Failed to fetch tasks');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, [filters]);

  const handleCreateTask = async (taskData) => {
    try {
      const { data } = await createTask(taskData);
      setTasks([data, ...tasks]);
      toast.success('Task created successfully!');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create task');
    }
  };

  const handleUpdateTask = async (taskData) => {
    try {
      const { data } = await updateTask(editingTask._id, taskData);
      setTasks(tasks.map(t => t._id === editingTask._id ? data : t));
      setEditingTask(null);
      toast.success('Task updated successfully!');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update task');
    }
  };

  const handleDeleteTask = async (id) => {
    if (!window.confirm('Are you sure you want to delete this task?')) return;
    try {
      await deleteTask(id);
      setTasks(tasks.filter(t => t._id !== id));
      toast.success('Task deleted successfully!');
    } catch (error) {
      toast.error('Failed to delete task');
    }
  };

  return (
    <div className="container">
      <ToastContainer theme="dark" />
      
      <header className="header">
        <h1>TaskTracker Pro</h1>
      </header>

      <TaskForm 
        onSubmit={editingTask ? handleUpdateTask : handleCreateTask} 
        initialData={editingTask}
        onCancel={() => setEditingTask(null)}
      />

      <div className="glass-panel filter-bar">
        <div className="filter-group">
          <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Status:</label>
          <select 
            className="input-glass" 
            style={{ width: '140px', padding: '8px' }}
            value={filters.status}
            onChange={(e) => setFilters({ ...filters, status: e.target.value })}
          >
            <option value="">All</option>
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>
        </div>

        <div className="filter-group">
          <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Priority:</label>
          <select 
            className="input-glass" 
            style={{ width: '120px', padding: '8px' }}
            value={filters.priority}
            onChange={(e) => setFilters({ ...filters, priority: e.target.value })}
          >
            <option value="">All</option>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
        </div>

        <div className="filter-group" style={{ marginLeft: 'auto' }}>
          <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Sort by:</label>
          <select 
            className="input-glass" 
            style={{ width: '150px', padding: '8px' }}
            value={filters.sort}
            onChange={(e) => setFilters({ ...filters, sort: e.target.value })}
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>
          Loading tasks...
        </div>
      ) : tasks.length === 0 ? (
        <div className="glass-panel" style={{ textAlign: 'center', padding: '60px', color: 'var(--text-muted)' }}>
          <h3>No tasks found</h3>
          <p style={{ marginTop: '8px' }}>Create a new task above to get started!</p>
        </div>
      ) : (
        <div className="task-grid">
          {tasks.map(task => (
            <TaskItem 
              key={task._id} 
              task={task} 
              onEdit={setEditingTask}
              onDelete={handleDeleteTask}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
