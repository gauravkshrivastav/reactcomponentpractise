import React from "react";
import { useFetchUserQuery,usecreateUserQuery } from "./userslice";


const Showlist  = ()=>{

    const userid = 1;
    const { data, error, isLoading, isError,isSuccess }  = useFetchUserQuery(userid);

    console.log("usefetchUserQuery",data,isLoading);

    return (
        <>
        <ul>
        {data && data.map((element,index)=>
            <li key={index}>{element?.name}</li>
        )}
        </ul>
        </>
    )
};

export default Showlist;