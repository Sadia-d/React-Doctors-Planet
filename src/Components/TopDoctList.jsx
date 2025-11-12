import { Link } from "react-router";


const TopDoctList = ({p}) => {
   const {id,name, image, speciality, education, workingAt,} = p;
    return (
        <div>
             <div className="card bg-base-100 w-[340] shadow-xl">
                <figure>
                    <img
                        src={image}
                        alt={`${name}'s image`} />
                </figure>
                <div className="card-body">
                    <h2 className="text-3xl font-semibold text-blue-600">{name}</h2>
                    <div className='font-bold text-md'>
                        <p>Speciality : {speciality}</p>
                        <p>Education : {education}</p>
                        <p>Workin At : {workingAt}</p>
                    </div>
                   
                    
                         <Link className='btn bg-blue-600 text-white mt-1.5 hover:bg-blue-700 w-full' to={`/doctors-details/${id}`}>Show Details</Link>
                        
                
                </div>
            </div>
        </div>
    );
};

export default TopDoctList;