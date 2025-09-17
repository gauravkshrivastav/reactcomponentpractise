import { useState } from "react"; 
export const IterateRemove = ()=>{
const [ numbers , setNumber ] = useState([1,2,3,4,5]);

    const removeItem = (num,index)=> {
           setNumber(numbers.filter((_,i) => i !== index));       
    }

    return (
        <>
        <ul>
            {numbers && numbers.map((num,index)=>{
            return (
            <li key={index}>
            {num}  <button onClick={()=>removeItem(num,index)}>❌</button> 
             </li>
       ) })}
            </ul>
        </>
    )
}

