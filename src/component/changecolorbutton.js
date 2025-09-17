import React, { useState } from "react";


export const Changebutton  = ()=> {

  const [Color,Setcolor] = useState("red");
  const [inputcolor,setInputcolor] = useState("");

  const Colors = ["green","blue"];


  const setInputcolortext = (e)=>{
    const textcolor = e.target.value;
    console.log("textcolor",textcolor);
    setInputcolor(textcolor);
  }


  return (
    <div className="App">

    <input className="inputext" placeholder="add color" value={inputcolor} onChange={(e)=>setInputcolortext(e)} type="text" />
    
     {Colors.map((col)=>  ( 
      <button onClick={()=>Setcolor(col)}>{col}</button>
    ))}

<p style={{color:Color}}>Color Text</p> 

    </div>
  );
}


