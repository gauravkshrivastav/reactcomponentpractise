import { useState } from "react";

export const InputaddArray = () => {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");

  const addTask = () => {
    if (!input.trim()) return;
    setTasks([...tasks, input]);
    setInput("");
  };

  return (
    <>
      <input value={input} onChange={e => setInput(e.target.value)} />
      <button onClick={addTask}>Add</button>
      <ul> {tasks.map((task,i)=>{
           return <li key={i}>{task}</li>;
      })}
      </ul>
    </>
  );
};
