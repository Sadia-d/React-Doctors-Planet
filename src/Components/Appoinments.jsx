import { useContext } from 'react';
import { AppContext } from '../Context/AppContext';
import { Link } from 'react-router';
import toast from 'react-hot-toast';

const Appoinments = () => {

  const { apoinmentDoctor } = useContext(AppContext);
  const { handleCencelAppoinment } = useContext(AppContext);

  const handleCenceled = (id) => {
    handleCencelAppoinment(id);
    toast.error(`Appointment Cancelled}`, {
            style: {
              fontSize: '18px',  
              padding: '16px 24px',
              borderRadius: '12px'
            }
        })

  }

  return (
    <div className='mt-14'>
      <div className='text-center'>
        <h1 className='text-2xl font-bold'>My Today's Appointments</h1>
      </div>
      {
        apoinmentDoctor.map((doctor, index) => {
          return (
            <div key={index} className='mt-6'>
              <div className=' w-5/6   mx-auto  bg-white shadow-2xl rounded-lg'>

                <div className=' flex justify-around items-center py-4 mb-5'>
                  <div>
                    <h1 className='text-2xl font-bold' >{doctor.name}</h1>
                    <p className='text-lg text-gray-500 mt-2'>{doctor.education}</p>
                  </div>
                  <div>
                    <p className='text-xl text-gray-400 font-bold'>Appoinment Fee : {doctor.fees} </p>
                  </div>

                </div>
                <hr className='w-[800px] container mx-auto text-gray-400 py-3' />

                <div className=' pt-3 py-6 flex justify-center'>
                  <Link to={'/cancel'} > <button onClick={()=>handleCenceled(doctor.id)}  className='btn lg:w-[240px] btn-outline btn-info hover:bg-blue-500 '>Cancel Appointment</button></Link>
                </div>
              </div>

            </div>
          )
        })
      }
    </div>
  );
};

export default Appoinments;