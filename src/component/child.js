import React, { useRef } from "react";


export const Child = ({ datatransfer, onItemSelect }) => {

    console.log(">>>>>datatransfer", datatransfer);

    const sendData = (data) => {

        console.log(">>>>>>>>>>>child", data);

        onItemSelect(data);

    }

    return (
        <>

            {datatransfer.map((data, i) => {
                return (
                    <ul key={i}>
                        <li onClick={() => sendData(data)} >{data?.name}</li>
                    </ul>
                )
            })}


        </>
    )
};