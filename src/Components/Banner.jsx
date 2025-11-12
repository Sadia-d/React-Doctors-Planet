
import { Link } from 'react-router';
import banner from '../assets/banner.jpeg'
const Banner = () => {
    return (
        <div>
              <div
                className="hero min-h-[540px]"
                style={{
                    backgroundImage:
                        `url(${banner})`,
                }}
            >
                <div className=""></div>
                <div className="hero-content text-neutral-content text-center">
                    <div className="max-w-md">
                        <h1 className="mb-5 text-4xl text-blue-600 font-bold">  Find Your Doctor Easily</h1>
                        <p className="mb-5 font-medium text-gray-700">
                            Book appointments with top doctors near you.
                        </p>
                        <div>
                            <Link to={'/doctors'}> <button className="btn bg-blue-500 hover:bg-blue-700 border-none text-white">Book Appoinment</button></Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Banner;