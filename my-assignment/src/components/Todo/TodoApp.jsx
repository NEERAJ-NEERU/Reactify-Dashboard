import React, { useState, useMemo } from 'react';
import useLocalStorage from '../../hooks/useLocalStorage';

const makeId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

export default function TodoApp() {
  const [tasks, setTasks] = useLocalStorage('todo_tasks', []);
  const [filter, setFilter] = useLocalStorage('todo_filter', 'all');

  const addTask = (text, priority = 'low') => {
    const newTask = { id: makeId(), text: text.trim(), completed: false, priority };
    if (!newTask.text) return;
    setTasks((t) => [newTask, ...t]);
  };

  const toggle = (id) => setTasks((t) => t.map(task => task.id === id ? { ...task, completed: !task.completed } : task));
  const remove = (id) => setTasks((t) => t.filter(task => task.id !== id));

  const filtered = useMemo(() => {
    return tasks.filter(task => {
      if (filter === 'active') return !task.completed;
      if (filter === 'completed') return task.completed;
      return true;
    });
  }, [tasks, filter]);

  return (
    <div className="panel">
      <h2>Todo App ✅</h2>
      <TaskForm onAdd={addTask} />
      <div className="controls">
        <button onClick={() => setFilter('all')} className={filter==='all'?'active':''}>All</button>
        <button onClick={() => setFilter('active')} className={filter==='active'?'active':''}>Active</button>
        <button onClick={() => setFilter('completed')} className={filter==='completed'?'active':''}>Completed</button>
      </div>
      <TaskList tasks={filtered} onToggle={toggle} onRemove={remove} />
      <p className="muted">Total: {tasks.length} • Showing: {filtered.length}</p>
    </div>
  );
}

function TaskForm({ onAdd }) {
  const [text, setText] = useState('');
  const [priority, setPriority] = useState('low');

  const submit = (e) => {
    e.preventDefault();
    onAdd(text, priority);
    setText('');
    setPriority('low');
  };

  return (
    <form onSubmit={submit} className="task-form">
      <input value={text} onChange={e => setText(e.target.value)} placeholder="Add task..." />
      <select value={priority} onChange={e => setPriority(e.target.value)}>
        <option value="low">Low</option>
        <option value="med">Medium</option>
        <option value="high">High</option>
      </select>
      <button type="submit">Add</button>
    </form>
  );
}

function TaskList({ tasks, onToggle, onRemove }) {
  if (!tasks.length) return <p className="muted">No tasks</p>;
  return (
    <ul className="task-list">
      {tasks.map(task => (
        <li key={task.id} className={`task ${task.completed ? 'done' : ''}`}>
          <label>
            <input type="checkbox" checked={task.completed} onChange={() => onToggle(task.id)} />
            <span className="text">{task.text}</span>
            <span className={`pill ${task.priority}`}>{task.priority}</span>
          </label>
          <button className="remove" onClick={() => onRemove(task.id)}>×</button>
        </li>
      ))}
    </ul>
  );
}
