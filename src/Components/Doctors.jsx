import React, { useState } from 'react';
import { useLoaderData } from 'react-router';
import DoctorCard from './DoctorCard';
import DocBanners from './DocBanners';


const Doctors = () => {
    const data = useLoaderData();
    const [doctors, setDoctors] = useState(data);
  

    const handleSearchDoctors = (e) => {
        e.preventDefault();
        const searchKeywords = e.target.search.value;
        if (searchKeywords) {
            const searchResult = data.filter((d) => d.name.toLowerCase().includes(searchKeywords.toLowerCase()))
            setDoctors(searchResult)
        }
        else{
            setDoctors(data);
        }
    }


    return (
        <div>
            {/* banner */}
                <DocBanners></DocBanners>
              {/* banner */}

            <div className='text-center md:mt-24 mt-6 mb-4 '>
                <h1 className='font-bold text-4xl text-blue-500'>Here are our all Doctors</h1>
                <h1 className='font-medium text-gray-600 text-2xl'>Doctors : {data.length}</h1>
            </div>
            <div className='w-full mb-7'>
                <form onSubmit={handleSearchDoctors} className='flex justify-center items-center flex-col space-y-8'>
                    <input className='outline outline-blue-600 px-4 py-3 w-6/12 rounded-xl' type="search" name="search" id="" />
                    <button className='btn btn-outline btn-info text-2xl'>Search</button>
                </form>
            </div>
            <div className='grid  lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-5 px-6 justify-items-center mb-16'>
                {
                    doctors.map((doctor) => <DoctorCard key={doctor.id} doctor={doctor}></DoctorCard>)
                }
            </div>
        </div>
    );
};

export default Doctors;