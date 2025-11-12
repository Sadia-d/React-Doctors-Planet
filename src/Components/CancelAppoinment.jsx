import { Link } from "react-router";


const CancelAppoinment = () => {
    return (
        <div>
          <h1>No Appointment Booked Yet</h1>
          <Link to={'/doctors'} ><button>Please book an appoinment</button></Link>
        </div>
    );
};

export default CancelAppoinment;