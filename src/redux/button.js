import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addTodo,deleteTodo } from './actions/actions';

const TodoApp = () => {
  const [task, setTask] = useState('');
  // const todos = useSelector((state) => state.todo.todos);
  const todos = [];

  const dispatch = useDispatch();

  const handleAddTodo = () => {
    if (task.trim() !== '') {
      dispatch(addTodo(task));
      setTask('');
    }
  };

  const handleDeleteTodo = (index) => {
     dispatch(deleteTodo(index));
  };

  console.log("todos",todos);

  return (
    <div style={{ margin: '20px' }}>
      <h2>Redux Todo List 📝</h2>
      <input
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Enter task"
      />
      <button onClick={handleAddTodo}>Add</button>

      <ul>
        {todos && todos.map((todo, index) => (
          <li key={index}>
            {todo}
            <button style={{ marginLeft: '10px' }} onClick={() => handleDeleteTodo(index)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TodoApp;
