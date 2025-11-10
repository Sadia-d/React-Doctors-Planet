import { createBrowserRouter } from "react-router";
import RootLayout from "./RootLayout";
import Home from "./Home";
import About from "./About";
import Doctors from "./Doctors";
import ContactUs from "./ContactUs";
import DoctorDetails from "./DoctorDetails";
import Appoinments from "./Appoinments";


export const router = createBrowserRouter([
    {
        path: '/', 
        element : <RootLayout></RootLayout>, 
        children : [
            {
                index : true, 
                element : <Home></Home>
            }, 
            {
                path : '/about', 
                element: <About></About>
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
                path : '/contact-us', 
                element : <ContactUs></ContactUs> 
            }
        ]
    }
])