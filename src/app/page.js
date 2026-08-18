'use client';

import { useState, useEffect } from 'react';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [currentFilter, setCurrentFilter] = useState('all');

  useEffect(() => {
    const savedTasks = localStorage.getItem('tasks');
    if (savedTasks) {
      try {
        setTasks(JSON.parse(savedTasks));
      } catch (e) {
        console.error('Failed to parse tasks from localStorage', e);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (inputValue.trim() === '') return;

    const newTask = {
      id: Date.now(),
      text: inputValue.trim(),
      completed: false,
    };

    setTasks([newTask, ...tasks]);
    setInputValue('');
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      addTask();
    }
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id) => {
    const confirmed = window.confirm('Устгахдаа итгэлтэй байна уу бат уу таг уу яг уу?');
    if (confirmed) {
      setTasks(tasks.filter((task) => task.id !== id));
    }
  };

  const clearCompleted = () => {
    const confirmed = window.confirm('Устгахдаа итгэлтэй байна уу бат уу таг уу яг уу?');
    if (confirmed) {
      setTasks(tasks.filter((task) => !task.completed));
    }
  };

  const filteredTasks = tasks.filter((task) => {
    if (currentFilter === 'active') return !task.completed;
    if (currentFilter === 'completed') return task.completed;
    return true;
  });

  const completedCount = tasks.filter((t) => t.completed).length;

  return (
    <div className="todo-container">
      <h2>To-Do-List</h2>

      <div className="input-section">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyPress}
          placeholder="Add a new task..."
        />
        <button id="addTaskBtn" onClick={addTask}>
          Add
        </button>
      </div>

      <div className="filter-section">
        <button
          className={`filter-btn ${currentFilter === 'all' ? 'active' : ''}`}
          onClick={() => setCurrentFilter('all')}
        >
          All
        </button>
        <button
          className={`filter-btn ${currentFilter === 'active' ? 'active' : ''}`}
          onClick={() => setCurrentFilter('active')}
        >
          Active
        </button>
        <button
          className={`filter-btn ${currentFilter === 'completed' ? 'active' : ''}`}
          onClick={() => setCurrentFilter('completed')}
        >
          Completed
        </button>
      </div>

      <ul id="taskList">
        {filteredTasks.map((task) => (
          <li key={task.id} className={task.completed ? 'completed' : ''}>
            <input
              type="checkbox"
              className="task-checkbox"
              checked={task.completed}
              onChange={() => toggleTask(task.id)}
            />
            <span className="task-text">{task.text}</span>
            <button className="delete-btn" onClick={() => deleteTask(task.id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>

      {tasks.length === 0 && (
        <p className="empty-msg">No tasks yet. Add one above!</p>
      )}
      {tasks.length > 0 && filteredTasks.length === 0 && (
        <p className="empty-msg">No tasks found in this section.</p>
      )}

      {tasks.length > 0 && (
        <div className="list-footer" id="listFooter">
          <span id="taskStats">
            {completedCount} of {tasks.length} tasks completed
          </span>
          <button id="clearCompletedBtn" onClick={clearCompleted}>
            Clear Completed
          </button>
        </div>
      )}

      <div className="footer">
        Powered by <span className="brand">Pinecone academy</span>
      </div>
    </div>
  );
}