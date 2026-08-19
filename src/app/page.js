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
    const confirmed = window.confirm('Устгахдаа итгэлтэй байна уу?');
    if (confirmed) {
      setTasks(tasks.filter((task) => task.id !== id));
    }
  };

  const clearCompleted = () => {
    const confirmed = window.confirm('Устгахдаа итгэлтэй байна уу?');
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

  const filterBtnClass = (filter) =>
    `px-4 py-2 rounded-lg font-medium transition-colors ${
      currentFilter === filter
        ? 'bg-blue-500 text-white'
        : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
    }`;

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white w-full max-w-3xl rounded-2xl shadow-lg p-8 flex flex-col">
        <h2 className="text-center text-4xl font-bold text-gray-900 mb-6">
          To-Do-List
        </h2>

        <div className="flex gap-3 mb-4">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder="Add a new task..."
            className="flex-1 px-4 py-3 border border-gray-300 rounded-xl text-lg text-gray-700 placeholder-gray-400 outline-none focus:border-blue-500 transition-colors"
          />
          <button
            id="addTaskBtn"
            onClick={addTask}
            className="bg-blue-500 hover:bg-blue-600 text-white font-semibold px-6 rounded-xl text-lg transition-colors"
          >
            Add
          </button>
        </div>

        <div className="flex gap-2 mb-5">
          <button
            className={filterBtnClass('all')}
            onClick={() => setCurrentFilter('all')}
          >
            All
          </button>
          <button
            className={filterBtnClass('active')}
            onClick={() => setCurrentFilter('active')}
          >
            Active
          </button>
          <button
            className={filterBtnClass('completed')}
            onClick={() => setCurrentFilter('completed')}
          >
            Completed
          </button>
        </div>

        <ul className="flex flex-col gap-2.5 mb-4 max-h-[300px] overflow-y-auto">
          {filteredTasks.map((task) => (
            <li
              key={task.id}
              className="flex items-center gap-3 px-4 py-3.5 bg-gray-100 rounded-md"
            >
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => toggleTask(task.id)}
                className="w-6 h-6 cursor-pointer accent-blue-500 rounded"
              />
              <span
                className={`flex-1 text-xl transition-all ${
                  task.completed
                    ? 'line-through text-gray-400'
                    : 'text-gray-800'
                }`}
              >
                {task.text}
              </span>
              <button
                onClick={() => deleteTask(task.id)}
                className="bg-red-100 hover:bg-red-200 text-red-500 font-medium text-lg px-3.5 py-1.5 rounded-md transition-colors"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>

        {tasks.length === 0 && (
          <p className="text-center text-gray-500 text-xl my-5">
            No tasks yet. Add one above!
          </p>
        )}
        {tasks.length > 0 && filteredTasks.length === 0 && (
          <p className="text-center text-gray-500 text-xl my-5">
            No tasks found in this section.
          </p>
        )}

        {tasks.length > 0 && (
          <div className="flex justify-between items-center border-t border-gray-200 pt-4 mb-5 text-lg text-gray-600">
            <span>
              {completedCount} of {tasks.length} tasks completed
            </span>
            <button
              onClick={clearCompleted}
              className="bg-transparent text-red-500 font-semibold hover:underline"
            >
              Clear Completed
            </button>
          </div>
        )}

        <div className="text-center text-lg text-gray-600 border-t border-gray-100 pt-4">
          Powered by{' '}
          <span className="text-blue-500 font-semibold">Pinecone academy</span>
        </div>
      </div>
    </div>
  );
}
