
import { useLoaderData } from 'react-router';
import image from '../assets/stethoscope-depressors-syringe-white-paper.jpg'
import TeamLeader from './Pages/TeamLeader';

const About = () => {
        const team = useLoaderData()
          
            
    return (
        <div className='mt-4'>


            <div
                className="hero min-h-[490px]"
                style={{
                    backgroundImage:
                        `url(${image})`,
                }}
            >
                <div className="hero-overlay"></div>
                <div className="hero-content text-neutral-content text-center">
                    <div className="max-w-md">
                        <h1 className="mb-5 text-5xl font-bold text-blue-600 ">About us</h1>

                    </div>
                </div>
            </div>

            {/* about  */}
            <section className="container mx-auto  py-12 text-center bg-white shadow-xl md:mt-14 mt-4 px-4">
                <h1 className="text-4xl font-bold text-blue-400 mb-4">About Doctors Planet</h1>
                <p className="text-gray-600 max-w-xl mx-auto">
                    Doctors Planet is dedicated to connecting patients with top doctors in their city.
                    We believe in quality healthcare, transparency, and ease of appointment booking.
                </p>
            </section>

            {/* mission */}
            <section className="py-12 container mb-8 mx-auto grid md:grid-cols-2 gap-8 items-center px-4">
                <div>
                    <h2 className="text-3xl font-bold text-blue-400  mb-4">Our Mission</h2>
                    <p>Provide easy access to top doctors and 
                        improve patient <br /> experience.</p>
                </div>
                <div>
                    <h2 className="text-3xl font-bold text-blue-400  mb-4">Our Vision</h2>
                    <p>Be the most trusted platform for booking doctor appointments online.</p>
                </div>
            </section>

            {/* team */}
            <div>
                <div className='text-center px-4'>
                    <h1 className='text-2xl text-blue-400  font-bold'>Our Leadership Team</h1>
                    <p className='text-gray-600 mt-4'>Meet the experts who drive our mission forward. Our leadership team brings decades of medical experience,<br /> innovation, and dedication to ensure the highest quality of care for our patients.
                    </p>
                </div>

                <div className='grid lg:grid-cols-3 md:grid-cols-2  
                grid-cols-1 justify-items-center gap-6 pt-11 lg:mb-16 mb-5' >
                    {
                        team.map((leader) => <TeamLeader 
                        key={leader.id}
                        leader={leader}
                        ></TeamLeader> )
                    }
                </div>
            </div>

        </div>
    );
};

export default About;