import React, { useEffect, useState} from "react";


export const DebounceSearch = ()=> {


const [search, setSearch] = useState('');


    const ApiUrl = `https://jsonplaceholder.typicode.com/users`;

    const Handlesearchvalue = (e) => {

        setSearch(e);
        console.log(">>>>>>>>>",e);

    }


    useEffect (()=>{
        const debounce = setTimeout(() => {
            if(search) {
                fetch(ApiUrl).then((res)=>res.json())
                .then((data)=>{
                    console.log("data>>>>>>>>>>>>>>>>>>>>>>>",data);
                })
            } 
        }, 1000);
        return  ()=> clearTimeout(debounce);

       

    },[search]);

    return (

        <>

        <input type="text" value={search} onChange={(e)=>Handlesearchvalue(e.target.value)} placeholder="Search" />
        
        
        </>
    )



};



