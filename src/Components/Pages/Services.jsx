

const Services = () => {
    return (
        
            <section id="services" className="container mx-auto py-12 text-center ">
                <h2 className="text-3xl font-bold text-blue-600 mb-4">
                    Our Services
                </h2>
                <p className="text-gray-700 max-w-2xl mx-auto mb-8 text-lg leading-relaxed">
                    From general consultations to specialized treatments, we provide comprehensive healthcare services
                    delivered by experienced doctors. Your wellbeing is our top priority.
                </p>

                <div className="grid md:grid-cols-3 gap-8">
                   
                    <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition">
                        <h3 className="text-xl font-semibold mb-2">Cardiology</h3>
                        <p className="text-gray-600">Heart health checkups, diagnostics, and treatment by expert cardiologists.</p>
                    </div>
                    <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition">
                        <h3 className="text-xl font-semibold mb-2">Pediatrics</h3>
                        <p className="text-gray-600">Comprehensive care for children and adolescents by specialized pediatricians.</p>
                    </div>
                    <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition">
                        <h3 className="text-xl font-semibold mb-2">Dermatology</h3>
                        <p className="text-gray-600">Skin consultations, treatment, and procedures by experienced dermatologists.</p>
                    </div>
                </div>
            </section>

        
    );
};

export default Services;