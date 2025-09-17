import React, { useState } from "react";


export const DropdownSelect = ()=>{

    const arraylist = ["Apple", "Banana", "Mango"];
    const [selected, setSelected] = useState('');


    const handleselect = (e)=>{

        const selectedvalue = e.target.value;
        setSelected(selectedvalue);

    }

    return (

        <>

        <select onChange={handleselect}>
            {arraylist && arraylist.map((data,index)=>{
                return (
                    <>
                    <option key={index} value={data}>{data}</option>
                    </>
                )
            })}
        </select>


        <select value={selected}>
        {arraylist && arraylist.map((data,index)=> {
                return (
                    <>
                    <option key={index} value={data}>{data}</option>
                    </>
                )
            })}

        </select>

        {selected && selected}
        
        
        </>
    )
}