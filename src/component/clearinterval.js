import React, { useState, useEffect } from 'react';

export const ClearInterval = () => {
    const [count, setCount] = useState(0);
    const [running, setRunning] = useState(true); // ✅ controls timer state


    useEffect(() => {
        if (!running) return; // exit early if not running
        const timer = setInterval(() => {
            console.log(`Count is: ${count}`);
                  setCount((prev) => prev + 1);

        }, 1000);
        return () => clearInterval(timer);

    }, [running,count]);

      const stopTimer = () => {
    setRunning(false); // stop interval
    console.log("Timer stopped");
  };

    return ( 
    <>
    {<h2>Count: {count}</h2>}
    <button onClick={stopTimer}>Increment</button>
    </>
    )
}

// const logCount = (count) => {

//     useEffect(() => {
//         const timer = setInterval(() => {
//             console.log(`Count is: ${count}`);
//         }, 1000);

//     });

// console

//     return (<>
//         <h2>Count: {count}</h2>
//     </>) 


// };




