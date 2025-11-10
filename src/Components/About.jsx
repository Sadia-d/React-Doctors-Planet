
import image from '../assets/stethoscope-depressors-syringe-white-paper.jpg'

const About = () => {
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
                        <h1 className="mb-5 text-5xl font-bold">About us</h1>

                    </div>
                </div>
            </div>

            {/* about  */}
            <section className="container mx-auto  py-12 text-center bg-green-50 mt-7">
                <h1 className="text-5xl font-bold text-blue-400 mb-4">About Doctors Planet</h1>
                <p className="text-gray-600 max-w-xl mx-auto">
                    Doctors Planet is dedicated to connecting patients with top doctors in their city.
                    We believe in quality healthcare, transparency, and ease of appointment booking.
                </p>
            </section>

            {/* mission */}
            <section className="py-12 container mb-8 mx-auto grid md:grid-cols-2 gap-8 items-center">
                <div>
                    <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
                    <p>Provide easy access to top doctors and improve patient experience.</p>
                </div>
                <div>
                    <h2 className="text-3xl font-bold mb-4">Our Vision</h2>
                    <p>Be the most trusted platform for booking doctor appointments online.</p>
                </div>
            </section>


        </div>
    );
};

export default About;