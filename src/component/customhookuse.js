import React, { useEffect } from "react";
import { useCounter, useFetch } from "./customhook";


export const Customhook = ()=>{

    const { count,increment,decrement,reset } = useCounter();

    return (
        <>

     <h2>Count: {count}</h2>
      <button onClick={increment}>➕ Increment</button>
      <button onClick={decrement}>➖ Decrement</button>
      <button onClick={reset}>🔁 Reset</button>
        </>
    )
}

export const UserList = () => {
  const { data, loading, error } = useFetch("https://jsonplaceholder.typicode.com/users");

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;
console.log("data in userlist",data);
  return (
    <ul>
      {/* {data.map((user) => <li key={user.id}>{user.name}</li>)} */}
    </ul>
  );
};


//  custom hook is used for resuable javascript function start with use and encapuslate and state logic 
//  with usestate and use useEffect