import React, { useState, useCallback, memo } from "react";

const Child = memo(({ adjective, getAdjective }) => {
  console.log("Child rendered", adjective); // Logs only when `adjective` changes
  return <div>I am a {adjective} Navbar       
          <button onClick={()=>{getAdjective()}}>{getAdjective()}</button>
</div>;
});

export const Practise1 = () => {
  const [count, setCount] = useState(0);
  const [count1, setCount2] = useState(0);

  const [adjective, setAdjective] = useState("good");



  const increment = () => {

    console.log(">>>>increment");
    setCount(count + 1);
  };

  const checkfunc = () => {

    console.log(">>>>checkfunc");

    setCount2(count1 + 1);
  };

  // ✅ Memoize function so it doesn't recreate on every render
  const Adjectiveclick = () => {
    console.log("App rendered"); // Logs on every render

  return "another" + count
}



  return (
    <div>
      <p>Count: {count}</p>
      <Child adjective={adjective} getAdjective={Adjectiveclick} />
      <button onClick={increment}>Click</button>
      <button onClick={checkfunc}>Clickssss</button>

    </div>
  );
};
