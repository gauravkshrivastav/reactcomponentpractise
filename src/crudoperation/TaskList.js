import React from 'react';
import TaskItem from './Taskitem'; // Corrected import and filename
import './task.css';

function TaskList({ tasks, toggleTask, removeTask }) {
    return (
        <ul className="task-list">
            {tasks.map((task, index) => (
                <TaskItem
                    key={index}
                    task={task}
                    index={index}
                    toggleTask={toggleTask}
                    removeTask={removeTask}
                />
            ))}
        </ul>
    );
}

export default TaskList;
