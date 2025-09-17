import React, { useState, useCallback, memo } from "react";

// Child component (React.memo prevents unnecessary re-renders)
const Child = memo(({ onClick }) => {
  console.log("Child component rendered!");
  return <button onClick={onClick}>Click Me</button>;
});

const Parent = () => {
  const [count, setCount] = useState(0);

  // Memoized function (only changes when `count` changes)
  const handleClick = useCallback(() => {
    console.log("Button clicked!");
  }, []);

  return (
    <div>
      <h2>Count: {count}</h2>
      <button onClick={() => setCount(count + 1)}>Increment Count</button>

      <Child onClick={handleClick} />
      
    </div>
  );
};



export default Parent;
