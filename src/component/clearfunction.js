import React, { useState, useEffect } from 'react';



const ClearInterval = () => {
    const [count, setCount] = useState(0);
    const [running, setRunning] = useState(true); // ✅ controls timer state

    useEffect(() => {
        let interval = null;
        if (running) {
            interval = setInterval(() => {
                setCount((prevCount) => prevCount + 1);
            }, 1000);
        } else if (!running && count !== 0) {
            clearInterval(interval);
        }
        return () => clearInterval(interval);
    }, [running, count]); // ✅ added 'running' to dependency array
    return (
        <div>
            <h1>Count: {count}</h1>
            <button onClick={() => setRunning(!running)}>
                {running ? 'Pause' : 'Resume'}
            </button>
        </div>
    );
}



