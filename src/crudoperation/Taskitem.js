import React from 'react';
import './task.css';

function TaskItem({ task, index, toggleTask, removeTask }) {
    return (
        <li className="task-item">
            <span
                style={{
                    textDecoration: task.completed ? 'line-through' : '', // Corrected 'textDecleration' to 'textDecoration'
                }}
                onClick={() => toggleTask(index)}
                className="task-text"
            >
                {task.text}
            </span>
            <div className="task-action">
                <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => toggleTask(index)}
                    className="task-checkbox"
                />
                <button onClick={() => removeTask(index)} className="delete-button">
                    Delete
                </button>
            </div>
        </li>
    );
}

export default TaskItem;
