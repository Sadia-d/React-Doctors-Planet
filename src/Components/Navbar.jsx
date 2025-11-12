
import { Link, NavLink } from 'react-router';

const Navbar = () => {

    const navLink = <>
        <div className='flex md:flex-row flex-col justify-center gap-5  font-medium'>
            <NavLink className={({ isActive }) => isActive ? "border-b-2 text-yellow-600 font-bold" : ""} to={'/'}>Home</NavLink>

            <NavLink className={({ isActive }) => isActive ? "border-b-2 text-yellow-600 font-bold" : ""} to={'/doctors'}>Doctors</NavLink>

            <NavLink className={({ isActive }) => isActive ? "border-b-2 text-yellow-600 font-bold" : ""} to={'/appoinments'}>Appoinments</NavLink>

            <NavLink className={({ isActive }) => isActive ? "border-b-2 text-yellow-600 font-bold" : ""} to={'/about'}>About</NavLink>

        </div>
    </>

    return (
        <div>
            <div className="navbar bg-base-100 shadow-sm">
                <div className="navbar-start">
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                        </div>
                        <ul
                            tabIndex="-1"
                            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                            {navLink}
                        </ul>
                    </div>
                    <a className="btn btn-ghost font-bold text-xl italic">Doctors <span className='text-blue-600' >Planet</span></a>
                </div>
                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal px-1">
                        {navLink}
                    </ul>
                </div>
                <div className="navbar-end">
                    <Link to={'/contact'}> <button 
                    className="btn bg-blue-500 text-white hover:bg-yellow-300">Contact</button></Link>
                </div>
            </div>
        </div>
    );
};

export default Navbar;