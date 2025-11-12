
import { Link } from 'react-router';

const DoctorCard = ({ doctor }) => {

 const {id,name, image, speciality, education, workingAt,} = doctor; 


    return (
        <div>
            <div className="card bg-base-100 w-[360] shadow-xl">
                <figure>
                    <img
                        src={image}
                        alt={`${name}'s image`} />
                </figure>
                <div className="card-body">
                    <h2 className="text-3xl font-bold text-blue-500">{name}</h2>
                    <div className='font-bold text-md'>
                        <p>Speciality : {speciality}</p>
                        <p>Education : {education}</p>
                        <p>Workin At : {workingAt}</p>
                    </div>
                   
                    
                         <Link
                          className='btn bg-blue-500
                           hover:bg-blue-800 w-full text-white' 
                           to={`/doctors-details/${id}`}>
                            Show Details</Link>
                        
                
                </div>
            </div>
        </div>
    );
};

export default DoctorCard;