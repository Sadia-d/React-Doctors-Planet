import bannar from '../assets/team-healthcare-experts-examining-xray-image-medical-clinic.jpg';

const DocBanners = () => {
  return (
    <section className="mt-16  py-12">
      <div className="container mx-auto flex flex-col-reverse md:flex-row items-center justify-between gap-10 px-6">
        
        {/* Text */}
        <div className="md:w-1/2 text-center md:text-left space-y-5">
          <h1 className="text-4xl md:text-5xl font-extrabold text-blue-700 leading-tight">
            Your Health, <br className="hidden md:block" /> Our Top Priority
          </h1>
          
          <p className="text-gray-700 text-lg leading-relaxed">
            At <span className="font-semibold text-blue-600">Doctors Planet</span>, 
            we believe your health deserves the utmost care and attention.
            Our team of highly experienced and trusted doctors is here to provide
            you with personalized medical advice, seamless appointment booking,
            and compassionate care every step of the way.
          </p>

          <p className="text-gray-600 text-base">
            Schedule your visit today and experience healthcare that truly prioritizes <strong>you</strong>.
          </p>

        </div>

        {/* Image */}
        <div className="md:w-1/2 flex justify-center">
          <img
            src={bannar}
            alt="Doctors team"
            className="rounded-2xl shadow-2xl object-cover w-full max-w-[600px] h-[320px] md:h-[400px] hover:scale-[1.02] transition-transform duration-300"
          />
        </div>
      </div>
    </section>
  );
};

export default DocBanners;
