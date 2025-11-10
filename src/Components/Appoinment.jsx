import React, { useContext } from 'react';
import { AppContext } from '../Context/AppContext';
import { Link } from 'react-router';

const Appoinment = () => {

    const { selectDoctor } = useContext(AppContext);




    return (
       <div>
        <div className='container mx-auto flex justify-center  '>
         <div className='card shadow-xl w-80  py-4 px-4 mt-4 '>
            <div className="flex items-center flex-col  mt-10">
                <img 
                    src={selectDoctor.image}

                    className=""
                />
                <h2 className="text-3xl font-bold mt-4">{selectDoctor.name}</h2>
                <p className='font-bold'>{selectDoctor.speciality}</p>
            </div>
        </div>
      
       </div>

       <div className='flex justify-center mt-4 '>
       <Link to={'/doctors'} > <button className='btn btn-success text-white'>Go Back</button></Link>
       </div>
       </div>
    );
};

export default Appoinment;