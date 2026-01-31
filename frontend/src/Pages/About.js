import React from 'react';
import pic from '../Assets/download (4).jpg'

const About = () => {
    return(
        <div className='container'>
            

                    <div className="min-h-screen flex items-center">
                        <div className="max-w-7xl mx-auto px-6 w-full">
                            <div className="grid md:grid-cols-2 gap-10 items-center">

                            {/* TEXT */}
                            <div>
                                <h5 className="text-4xl md:text-6xl font-bold leading-tight text-white">
                                <strong>About Us </strong>
                                </h5>

                                <p className="mt-6 text-gray-200 max-w-md">
                                    Welcome to the Lebanese International University (LIU), 
                                    a center of academic excellence and innovation in Lebanon.
                                    Founded with the vision of providing high-quality education 
                                    accessible to students across Lebanon and the region, 
                                    LIU has grown into one of the country’s leading private universities. 
                                    With 9 campuses nationwide, LIU offers a wide range of undergraduate, 
                                    graduate, and professional programs designed to prepare students for 
                                    successful careers in a globalized world.
                                </p>
                            </div>

                            {/* IMAGE */}
                            <div className="hidden md:flex justify-end">
                                <div className="w-[700px] h-[400px] rounded-3xl overflow-hidden ">
                                <img
                                    src={pic}
                                    alt="notFount"
                                    className="w-full h-full object-cover"
                                />
                                </div>
                            </div>

                            </div>
                        </div>
                        </div>

                <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-6 p-10">

                    <div className="backdrop-blur-xl bg-white/10 border border-white/10 rounded-xl p-6 shadow-lg hover:bg-white/20 transition">
                        <h2 className="text-2xl font-semibold text-white mb-2">Our Mission:<br/></h2>
                        <p className="text-gray-300"><br/>Our mission is to empower students through knowledge, critical thinking, and practical skills, fostering lifelong learning and contributing to the social and economic development of Lebanon.                            
                        </p>
                    </div>


                    <div className="backdrop-blur-xl bg-white/10 border border-white/10 rounded-xl p-6 shadow-lg hover:bg-white/20 transition">
                        <h2 className="text-2xl font-semibold text-white mb-2">Our Faculties and Programs</h2>
                        <p className="text-gray-300">  <br/>LIU offers programs across multiple faculties, including:<br/>
                                                        <br/>	•	Arts & Sciences
                                                        <br/>	•	Business & Management
                                                        <br/>	•	Education
                                                        <br/>	•	Engineering
                                                        <br/>	•	Pharmacy
                        </p>
                    </div>

                    <div className="backdrop-blur-xl bg-white/10 border border-white/10 rounded-xl p-6 shadow-lg hover:bg-white/20 transition">
                        <h2 className="text-2xl font-semibold text-white mb-2">Why Choose LIU?</h2>
                        <p className="text-gray-300">   <br/>	•	Experienced faculty and modern curricula
                                                        <br/>	•	State-of-the-art facilities across all campuses
                                                        <br/>	•	Strong emphasis on research, internships, and career readiness
                                                        <br/>	•	Vibrant student life with clubs, events, and cultural activities
                        </p>
                    </div>



                </div>

        </div>
    )
} 
export default About