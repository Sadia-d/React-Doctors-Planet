import { Link, useLoaderData } from 'react-router';
import img from '../assets/image.webp'
import { useEffect, useState } from 'react';
import TopDoctList from './TopDoctList';
import Banner from './Banner';
import Services from './Pages/Services';


const Home = () => {
    
    const [popular , setPopular] = useState([])
    const data = useLoaderData()

    useEffect( () =>{
       const isPopular = data.filter(doctor => doctor.isPopular)
       setPopular(isPopular)
    },[data])
    
   
    return (
        <div className='mt-8'>
            {/* banner section start */}
          <Banner></Banner>
            {/* banner section end*/}


            {/* search / services section start */}
            <section className="container mx-auto py-12 mt-7 bg-white shadow-xl text-center">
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

                    {/* popular docotrs */}

                    <div>
                      <div className='text-center py-5'>
                          <h1 className='text-3xl font-bold text-blue-600' > Popular Doctors 🩺</h1>
                          <p className='text-lg text-gray-600 pt-3.5'>Our most consulted and highly-rated doctors.</p>
                      </div>
                        <div className='grid md:grid-cols-2 lg:grid-cols-3 grid-cols-1 justify-items-center px-5 mt-6 gap-7' >
                            {
                                popular.map(p => <TopDoctList
                                key={p.id}
                                p={p}
                                ></TopDoctList>)
                            }
                        </div>
                    </div> 

                    {/* services */}
                    <Services></Services>


        </div>
    );
};

export default Home;