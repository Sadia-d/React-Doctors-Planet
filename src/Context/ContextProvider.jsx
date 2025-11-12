import { useState } from "react";
import { AppContext } from "./AppContext";


const ContextProvider = ({children}) => {

 const [apoinmentDoctor, setApoinmentDoctor] = useState([]);

    const handleAppoinmentDoctor = (doctors)=>{
       setApoinmentDoctor(prev => [...prev , doctors])
         
    }

    const handleCencelAppoinment=(id) =>{
        setApoinmentDoctor((prevAppointments) =>
    prevAppointments.filter((doctor, i) => i !== id)
  );
    }


    const [user,setUser] = useState({name:'Rahiim',  age:20, });

    const userInfo = {
        handleAppoinmentDoctor,
        user,
        setUser,
      apoinmentDoctor,
      setApoinmentDoctor,
      handleCencelAppoinment
    }
   


    return (
       <AppContext value={userInfo} >
        {children}
       </AppContext>
       
    );
};

export default ContextProvider;