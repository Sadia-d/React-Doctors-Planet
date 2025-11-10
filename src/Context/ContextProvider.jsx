import { useState } from "react";
import { AppContext } from "./AppContext";


const ContextProvider = ({children}) => {

 const [selectedDoctor, setSelectedDoctor] = useState("");

    const handleAppoinmentDoctor = (doctors)=>{
        // console.log('I got it' , doctors);
        setSelectedDoctor(doctors)
         
    }

    const [user,setUser] = useState({name:'Rahiim',  age:20, });

    const userInfo = {
        handleAppoinmentDoctor,
        user,
        setUser,
        selectedDoctor
    }
   


    return (
       <AppContext value={userInfo} >
        {children}
       </AppContext>
       
    );
};

export default ContextProvider;