import React, { Component, useContext, useState } from 'react';
import { Appcontext } from './usecontext';


const Toogle = () => {


    const { dark }  = useContext(Appcontext);

    const [count, setcount] = useState(0);
    const [toggle, settoggle] = useState(true);

    console.log("Practiseok>>>>>>>>>>>>");

    console.log("Prac>>>>>>>>>>>>,dark",dark);
    
    return (
        <>
            <h2>Practise</h2>
            {toggle ? <>{count} </> : "" }
            <button onClick={()=>{settoggle(!toggle)}}>Toggle</button>
            <button onClick={()=>{setcount(count+1)}}>Increment</button>
            <button onClick={() => setcount(count > 0 ? count - 1 : count)}>Decrement</button>
            </>
    )


};

export default Toogle;