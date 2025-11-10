import { useState } from "react";
import { AppContext } from "./AppContext";


const ContextProvider = ({children}) => {

    const [selectDoctor , setSelectDoctor] = useState(null)

    const handleAppoinmentDoctor = (doctors)=>{
        console.log('I got it' , doctors);
        setSelectDoctor(doctors)
         
    }

    const [user,setUser] = useState({name:'Rahiim',  age:20, });

    const userInfo = {
        handleAppoinmentDoctor,
        user,
        setUser,
        selectDoctor
    }
   


    return (
       <AppContext value={userInfo} >
        {children}
       </AppContext>
       
    );
};

export default ContextProvider;