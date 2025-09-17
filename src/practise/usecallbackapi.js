import React, { useState, useCallback } from "react";

export const UsecallbackApi = () => {
  const [data, setData] = useState(null);

  // useCallback ensures fetchData is the same function reference between renders
  const fetchData = useCallback(() => {
    fetch("https://jsonplaceholder.typicode.com/todos/1")
      .then((res) => res.json())
      .then((json) => setData(json));
  }, []);

  return (
    <div>
      <button onClick={fetchData}>Fetch Data</button>
      {data && <p>{data.title}</p>}
    </div> 
  );
};


