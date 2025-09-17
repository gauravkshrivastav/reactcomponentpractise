import React from 'react';
import { useState } from "react"; 

export const Testing = ()=> {


  const [UseState,SetState] = useState(1);

  const handleChange = () => {
    // // Correctly update state based on previous state value
    SetState(prevState => prevState + 1);
    SetState(prevState => prevState + 2);
    SetState(prevState => prevState + 3);

    SetState(2);
    SetState(3);
    SetState(4);


    // State logging will show the most up-to-date state using `useEffect`
    console.log(">>> Current state inside handleChange: ", UseState); 
  };
 
    
    return (
        <>

         <button onClick={handleChange}>Click multple state</button>  
       
        </>
        )
}

{/* <button onClick={() => removeItem(index)}>❌</button> */}
