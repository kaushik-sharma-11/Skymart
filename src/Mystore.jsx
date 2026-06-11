import { createContext, useState } from "react";

export let Mystore = createContext()

export let ContextProvider = ({children}) => {

    let [toggle , setToggle] = useState(true)

    let [flag , setFlag] = useState(true)

    let [registereduser , setRegisteredUser] = useState(
       JSON.parse(localStorage.getItem("reg users")) || [])

       let [loggeduser , setLoggeduser] = useState([])

    return <Mystore.Provider value={{

        toggle,
        setToggle,
        registereduser,
        setRegisteredUser,
        loggeduser,
        setLoggeduser,
        flag , 
        setFlag
    }}>

        {children}

    </Mystore.Provider>

}