
import { Link } from 'react-router';
import banner from '../assets/26807.jpg'
import img from '../assets/image.webp'

const Home = () => {
    return (
        <div className='mt-8'>
            {/* banner section start */}
            <div
                className="hero min-h-[540px]"
                style={{
                    backgroundImage:
                        `url(${banner})`,
                }}
            >
                <div className="hero-overlay"></div>
                <div className="hero-content text-neutral-content text-center">
                    <div className="max-w-md">
                        <h1 className="mb-5 text-5xl font-bold">  Find Your Doctor Easily</h1>
                        <p className="mb-5">
                            Book appointments with top doctors near you.
                        </p>
                        <div>
                            <Link to={'/doctors'}> <button className="btn hover:bg-blue-400">Book Appoinment</button></Link>
                        </div>
                    </div>
                </div>
            </div>
            {/* banner section end*/}


            {/* search / services section start */}
            <section className="container mx-auto py-12 mt-7 bg-green-50 text-center">
                <h2 className="text-3xl font-bold text-blue-600 mb-4">
                    Find the Right Doctor
                </h2>
                <p className="text-gray-600 mb-6">
                    Search for specialists or top-rated doctors in your city
                </p>
                <div className="flex justify-center gap-5 flex-wrap">
                    <Link to="/doctors">
                        <button className="btn bg-blue-500 text-white ">Search Doctors</button>
                    </Link>

                </div>
            </section>
            {/* search / services section end */}


            {/* why choose section */}

            <div className=" container mx-auto hero min-h-[500px] ">
                <div className="hero-content flex-col  lg:flex-row-reverse gap-16">
                    <img
                        src={img}
                        className="max-w-sm rounded-lg shadow-2xl"
                    />
                    <div>
                        <h2 className='text-xl font-semibold text-gray-600'>Why Doctors Planet </h2>
                        <h1 className="text-4xl pt-3 font-bold">Doctors Who Listen</h1>
                        <p className="py-6">
                            Our doctors spend time to get to know you and your health. They treat you with the respect and empathy you deserve and have years of local and international experience to give you advice you can rely on.
                        </p>

                    </div>
                </div>
            </div>
            {/* why choose section  end*/}

        </div>
    );
};

export default Home;