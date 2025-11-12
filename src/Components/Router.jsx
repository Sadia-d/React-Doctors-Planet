import { createBrowserRouter } from "react-router";
import RootLayout from "./RootLayout";
import Home from "./Home";
import About from "./About";
import Doctors from "./Doctors";
import DoctorDetails from "./DoctorDetails";
import Appoinments from "./Appoinments";
import CancelAppoinment from "./CancelAppoinment";
import TopDoctList from "./TopDoctList";
import Services from "./Pages/Services";
import Contact from "./Pages/Contact";



export const router = createBrowserRouter([
    {
        path: '/', 
        element : <RootLayout></RootLayout>, 
        children : [
            {
                index : true, 
                element : <Home></Home>,
                 loader: () => fetch('doctors.json')
               
            },  
            
            {
                path : '/about', 
                element: <About></About>,
                loader:() => fetch('/team.json')
            }, 
            {
                path : "/doctors", 
                element : <Doctors></Doctors>, 
                loader : () => fetch('doctors.json'),
                hydrateFallbackElement: <>
                    <h1>Error 404 Not found</h1>
                </>                 
            }, 
            { 
                 path: '/doctors-details/:id',
                 element : <DoctorDetails></DoctorDetails>,
                 loader : async ({ params }) => {
                    const pid = parseInt(params.id)
                    const data = await fetch('doctors.json'); 
                    const res = await data.json(); 
                    const doctor = res.find((doc) => doc.id === pid)
                    return doctor;
            }
         },
         
        
         {
            path:'/appoinments',
            element:<Appoinments></Appoinments>
         },
         {
            path:'/contact',
            element:<Contact></Contact>
         },
        
         {
            path:'/cancel',
            element:<CancelAppoinment></CancelAppoinment>
         },
           
        ]
    }
])