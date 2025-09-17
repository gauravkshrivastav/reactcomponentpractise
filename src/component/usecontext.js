import React, { createContext, useContext, useState } from "react";

const Appcontext   = createContext({});

const AppProvider = ({ children })=>{

    const [dark, setDark] = useState("Gaurav");

    return (
        <Appcontext.Provider value={{

            dark , setDark

        }}>

        {children}

        </Appcontext.Provider>
    )
};

export { Appcontext, AppProvider }

