import React, { useState } from 'react';
import './task.css';

function TaskForm({ addTask }) {
    const [task, setTask] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!task) return;
        addTask(task);
        setTask('');
    };

    return (
        <form className="task-form" onSubmit={handleSubmit}>
            <input
                type="text"
                className="task-input"
                placeholder="Enter a new task..."
                value={task}
                onChange={(e) => setTask(e.target.value)} // Corrected the camelCase 'onChange'
            />
            <button type="submit" className="task-button">Add</button>
        </form>
    );
}

export default TaskForm;
