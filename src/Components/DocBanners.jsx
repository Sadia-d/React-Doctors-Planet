
import bannar from '../assets/team-healthcare-experts-examining-xray-image-medical-clinic.jpg'

const DocBanners = () => {
    return (
        <div className='mt-12'>
            
                <div className=" container mx-auto flex md:flex-row flex-col lg:gap-12 px-4 items-center ">
                  
                    <div className='lg:w-[540px]' >
                        <h1 className="text-4xl font-bold">  Your Health, Our Top Priority</h1>
                      <p className='py-4'>  
                          At Doctors Planet, we believe your health deserves the utmost care and attention. 
                            Our team of highly experienced and trusted doctors is here to provide you with personalized medical advice, 
                            seamless appointment booking, and compassionate care every step of the way. 
                            Schedule your visit today and experience healthcare that truly prioritizes you.
                        
                        </p>
                       
                    </div>
                        <div  className=''>
                            <img src={bannar}  className="lg:h-[380px] lg:w-[640px] object-cover rounded-lg shadow-2xl" /> 
                            
                             </div>
                     
                  
                        </div>

                </div>
          
    );
};

export default DocBanners;