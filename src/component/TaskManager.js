'use client';
import React, { useState, useCallback, useMemo, useContext } from 'react';
import useLocalStorage from '../customHook/UseLocalStorage';
import { ThemeContext } from '@/context/ThemContext';

// Memoized Task Item
const TaskItem = React.memo(({ task, onToggleComplete, onDelete }) => {
  return (
    <div className='task_detail_box dflexc'>
      <span className='check dflexac'>
        <input
          type="checkbox"
          id={`task${task.id}`}
          checked={task.status === "Completed"}
          onChange={() => onToggleComplete(task.id)}
        />
        <label htmlFor={`task${task.id}`}>{task.tName}</label>
      </span>
      <span className='cross dflexc' onClick={() => onDelete(task.id)}>x</span>
    </div>
  );
});

const TaskManager = () => {
  const [input, setInput] = useState("");
  const [taskList, setTaskList] = useLocalStorage("taskList", []);
  const [filterStatus, setFilterStatus] = useState("All");

  // Theme context
  const { isDark, toggleTheme } = useContext(ThemeContext);

  const addTask = useCallback(() => {
    if (!input.trim()) return;
    const newTask = {
      id: Date.now(),
      tName: input.trim(),
      status: "Pending"
    };
    setTaskList(prev => [...prev, newTask]);
    setInput("");
  }, [input, setTaskList]);

  const completeTask = useCallback((id) => {
    setTaskList(prev =>
      prev.map(task =>
        task.id === id
          ? { ...task, status: task.status === "Pending" ? "Completed" : "Pending" }
          : task
      )
    );
  }, [setTaskList]);

  const deleteTask = useCallback((id) => {
    setTaskList(prev => prev.filter(task => task.id !== id));
  }, [setTaskList]);

  const filteredTasks = useMemo(() => {
    if (filterStatus === "All") return taskList;
    return taskList.filter(task => task.status === filterStatus);
  }, [filterStatus, taskList]);

  return (
    <div className={`taskManager_wrapper ${isDark ? 'night' : ''}`}>
      <div className='title dflexc'>
        <h2>Task Manager</h2>
        <div className='nightMode dflexac'>
          Mode:
          <div className='mode_switch' onClick={toggleTheme}>
            {!isDark ? <span>🌞</span> : <span>🌙</span>}
          </div>
        </div>
      </div>

      <div className='addTask'>
        <input
          type="text"
          placeholder='Add new task...'
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter') addTask(); }}
        />
        <button onClick={addTask}>+</button>
      </div>

      <div className='filter_option'>
        <button
          onClick={() => setFilterStatus("All")}
          className={filterStatus === "All" ? "active" : ""}
        >All</button>
        <button
          onClick={() => setFilterStatus("Completed")}
          className={filterStatus === "Completed" ? "active" : ""}
        >Completed</button>
        <button
          onClick={() => setFilterStatus("Pending")}
          className={filterStatus === "Pending" ? "active" : ""}
        >Pending</button>
      </div>

      <div className='task_list'>
        {filteredTasks.length === 0 ? (
          <p>No tasks to show</p>
        ) : (
          filteredTasks.map(task => (
            <TaskItem
              key={task.id}
              task={task}
              onToggleComplete={completeTask}
              onDelete={deleteTask}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default TaskManager;
