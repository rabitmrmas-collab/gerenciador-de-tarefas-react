import React, { useState, useEffect } from 'react';
import { Plus, Trash2, CheckCircle2, Circle } from 'lucide-react';

const TaskBoard = () => {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('@taskmanager:tasks');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (err) {
        return [];
      }
    }
    return [];
  });
  const [newTask, setNewTask] = useState('');

  useEffect(() => {
    localStorage.setItem('@taskmanager:tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (e) => {
    e.preventDefault();
    if (!newTask.trim()) return;

    setTasks([
      ...tasks,
      { id: crypto.randomUUID(), text: newTask.trim(), completed: false }
    ]);
    setNewTask('');
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const removeTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  // Sort tasks: uncompleted first
  const sortedTasks = [...tasks].sort((a, b) => {
    if (a.completed === b.completed) return 0;
    return a.completed ? 1 : -1;
  });

  return (
    <div className="glass-panel">
      <div className="task-header">
        <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <CheckCircle2 className="text-gradient" />
          Minhas Tarefas
        </h2>
        <span style={{ background: 'var(--primary)', color: '#fff', padding: '0.25rem 0.75rem', borderRadius: '1rem', fontSize: '0.875rem', fontWeight: 'bold' }}>
          {tasks.filter(t => !t.completed).length} pendentes
        </span>
      </div>

      <form onSubmit={addTask} className="task-form">
        <input 
          type="text" 
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="O que você precisa fazer hoje?" 
          className="input"
        />
        <button type="submit" className="btn" disabled={!newTask.trim()}>
          <Plus size={20} />
          Adicionar
        </button>
      </form>

      <div className="task-list">
        {sortedTasks.length === 0 ? (
          <div className="empty-state">
            <p>Você não tem tarefas no momento.</p>
            <p style={{ fontSize: '0.875rem' }}>Adicione algo acima para começar!</p>
          </div>
        ) : (
          sortedTasks.map(task => (
            <div key={task.id} className={`task-item ${task.completed ? 'task-completed' : ''}`}>
              <label className="task-content" style={{ cursor: 'pointer' }}>
                <input 
                  type="checkbox" 
                  checked={task.completed}
                  onChange={() => toggleTask(task.id)}
                  className="task-checkbox"
                />
                <span className="task-text">{task.text}</span>
              </label>
              <button 
                onClick={() => removeTask(task.id)} 
                className="btn-icon btn-danger"
                aria-label="Excluir tarefa"
              >
                <Trash2 size={18} />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default TaskBoard;
