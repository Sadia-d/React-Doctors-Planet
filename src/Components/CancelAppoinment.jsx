import { Link } from "react-router";


const CancelAppoinment = () => {
    return (
        <div className="w-5/6 mx-auto text-center bg-white shadow-2xl lg:mt-20 mt-8 py-10 px-10">
          <h1 className="text-3xl font-semibold" >No Appointment Booked Yet</h1>
         <div className="py-6">
           <Link to={'/doctors'} ><button className="bg-amber-500 px-4 py-1.5 hover:bg-amber-600  rounded-xl text-lg text-white ">Please book an appoinment</button></Link>
         </div>
        </div>
    );
};

export default CancelAppoinment;