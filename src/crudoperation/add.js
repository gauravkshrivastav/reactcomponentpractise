import React, { useState, useEffect } from 'react';
import TaskForm from './TaskForm'; // Corrected import statement
import TaskList from './TaskList'; // Corrected import statement
import './task.css';

const AddTask = ()=> {
    const [tasks, setTasks] = useState([]);

    useEffect(() => {
        const storedTasks = JSON.parse(localStorage.getItem('tasks'));
        if (storedTasks) setTasks(storedTasks);
    }, []);

    useEffect(() => {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }, [tasks]);

    const addTask = (task) => {
        setTasks([...tasks, { text: task, completed: false }]);
    };

    const toggleTask = (index) => {
        const newTasks = [...tasks];
        newTasks[index].completed = !newTasks[index].completed;
        setTasks(newTasks);
    };

    const removeTask = (index) => {
        const newTasks = tasks.filter((_, i) => i !== index);
        setTasks(newTasks);
    };

    return (
        <div className="app-container">
            <h1>To Do List</h1>
            <TaskForm addTask={addTask} />
            <TaskList tasks={tasks} toggleTask={toggleTask} removeTask={removeTask} />
            <div className="task-summary">
                <p>Total Tasks: {tasks.length}</p>
                <p>Completed Tasks: {tasks.filter(task => task.completed).length}</p>
            </div>
        </div>
    );
}

export default AddTask;
