'use client'  //context should be client side
import {createContext, useState} from "react"

export const ThemeContext=createContext();

export const ThemeProvider=({children})=>{
    const [mode,setMode]=useState("dark");

    const toggle=()=>{
        setMode(prev=>(prev==="dark"?"light":"dark"));
    }
    return(
        <ThemeContext.Provider value={{toggle,mode}}>  
        {/* here we are sending the functions toggle and mode to children by using the value attribute. i.e Any children can access them*/}
        <div className={`theme ${mode}`}>
            {children}
        </div>
        </ThemeContext.Provider>
    )    
    
}