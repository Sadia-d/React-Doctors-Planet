import React, { useContext } from 'react';
import { AppContext } from '../Context/AppContext';
import { Link } from 'react-router';

const DoctorCard = ({ doctor }) => {

   const {name, image, speciality, education, workingAt, experience} = doctor; 

    const {handleAppoinmentDoctor} = useContext(AppContext)


    return (
        <div>
            <div className="card bg-base-100 w-96 shadow-sm">
                <figure>
                    <img
                        src={image}
                        alt={`${name}'s image`} />
                </figure>
                <div className="card-body">
                    <h2 className="text-4xl font-bold text-blue-700">{name}</h2>
                    <div className='font-bold text-md'>
                        <p>Speciality : {speciality}</p>
                        <p>Education : {education}</p>
                        <p>Workin At : {workingAt}</p>
                    </div>
                    <div className="badge badge-info text-white">{experience}</div>
                    <div className='flex justify-center'>
                        <Link to={'/appointments'}>
                        <button onClick={()=>handleAppoinmentDoctor({name,image,speciality})} className='badge badge-info py-4 text-white'>
                            Appoionment
                        </button>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DoctorCard;