import { useContext } from "react";
import { Link, useLoaderData } from "react-router";
import { AppContext } from "../Context/AppContext";



const DoctorDetails = () => {
        const doctors = useLoaderData()
    const {name, image, speciality, education, workingAt, experience} = doctors; 

    const {handleAppoinmentDoctor} = useContext(AppContext)

    return (
        <div className='bg-sky-200 p-10'>
            <div className='flex justify-center items-center gap-10'>
                {/* image div */}
                <div className='w-[500px]'>
                    <img className='rounded-xl' src={image} />
                </div>

                {/* text div */}
                <div className='space-y-10'>
                    <div>
                        <h1 className='text-3xl font-bold text-blue-800'>Name : {name}</h1>
                    </div>
                    <div className='text-xl font-bold space-y-8'>
                        <h1>Speciality : {speciality}</h1>
                        <p>Education : {education}</p>
                        <p>Working at : {workingAt}</p>
                        <p>Experience : {experience}</p>
                    </div>
                    <Link to={'/appoinments'} ><button onClick={() =>handleAppoinmentDoctor(doctors)} className="btn ">Book to appoinment</button></Link>
                   
                </div>
            </div>
        </div>
    );
};

export default DoctorDetails;