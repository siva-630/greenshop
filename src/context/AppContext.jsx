import { Children, createContext, useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export const Appcontext =createContext();


export const AppcontextProvider =({Children})=>{
    const navigate =useNavigate();
    const[user,setUser] = useSate(null);
    const[isSeller,setIsSeller]=useState(false)

    const value ={navigate,user,setUser,setIsSeller,isSeller}

    return <Appcontext.Provider value={value}>
        {Children}
    </Appcontext.Provider>
}
export const useAppContext =()=>{
    return useContext(Appcontext)
}