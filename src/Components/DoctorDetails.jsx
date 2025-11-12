import { useContext } from "react";
import { Link, useLoaderData } from "react-router";
import { AppContext } from "../Context/AppContext";
import toast from "react-hot-toast";



const DoctorDetails = () => {
    const doctors = useLoaderData()
    const { name, image, speciality, education, workingAt, experience,fees } = doctors;

    const { handleAppoinmentDoctor } = useContext(AppContext);


    const handleAppoinment = () => {
        const success = handleAppoinmentDoctor(doctors)
        if (success) {
            toast.success('Your appointment booked successfully')
        }
        else {
            toast.error('Already booked  ')
        }

    }


    return (
        <div className='bg-sky-200 p-10 mt-5'>
            <div className='flex justify-center items-center gap-10'>
                {/* image div */}
                <div className='w-[500px]'>
                    <img className='rounded-xl' src={image} />
                </div>

                {/* text div */}
                <div className='space-y-5'>
                    <div>
                        <h1 className='text-3xl font-bold text-blue-800'>Name : {name}</h1>
                    </div>
                    <div className='text-lg font-medium space-y-4'>
                        <h1>Speciality : {speciality}</h1>
                        <p>Education : {education}</p>
                        <p>Working at : {workingAt}</p>
                       <div className="flex  gap-5">
                         <p>Experience : {experience}</p>
                         <p>Fees : {fees} tk </p>
                       </div>
                    </div>
                    <Link to={'/appoinments'} >
                    <button onClick={handleAppoinment} 
                    className="btn bg-yellow-500 text-white
                     hover:bg-amber-600 ">Book to appoinment</button></Link>

                </div>
            </div>
        </div>
    );
};

export default DoctorDetails;