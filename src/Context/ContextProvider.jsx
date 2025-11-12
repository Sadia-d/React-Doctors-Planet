import { useState } from "react";
import { AppContext } from "./AppContext";


const ContextProvider = ({children}) => {

 const [apoinmentDoctor, setApoinmentDoctor] = useState([]);

    const handleAppoinmentDoctor = (doctors)=>{

            const alreadyExist = apoinmentDoctor.some(doc => doc.id === doctors.id) 
            if(alreadyExist){
               return false
            }
       setApoinmentDoctor(prev => [...prev , doctors])
       return true
         
    }

    const handleCencelAppoinment=(id) =>{

      setApoinmentDoctor((prevAppointments) =>
      prevAppointments.filter((doctor) => doctor.id !== id)
    )
       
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