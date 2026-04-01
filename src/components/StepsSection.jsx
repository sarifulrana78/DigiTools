import React from 'react';
import { FiUserPlus, FiBox, FiPlayCircle } from 'react-icons/fi';

const StepsSection = () => {
  const steps = [
    {
      id: 1,
      icon: <FiUserPlus size={40} className="text-primary" />,
      title: "Create Account",
      description: "Sign up for free in seconds and access your dashboard."
    },
    {
      id: 2,
      icon: <FiBox size={40} className="text-primary" />,
      title: "Choose Products",
      description: "Browse our premium selected tools to boost productivity."
    },
    {
      id: 3,
      icon: <FiPlayCircle size={40} className="text-primary" />,
      title: "Start Creating",
      description: "Download and start using your premium tools immediately."
    }
  ];

  return (
    <section className="py-24 bg-white" id="how-it-works">
      <div className="max-w-7xl mx-auto px-8">
        
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-4">
            Get Started in 3 Steps
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            Start using premium digital tools in a few clicks, zero hassle.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
           {/* Horizontal Line connecting steps (visible on md+) */}
           <div className="hidden md:block absolute top-[60px] left-[15%] right-[15%] h-0.5 bg-purple-100 -z-10"></div>

          {steps.map((step) => (
            <div key={step.id} className="bg-white rounded-[2rem] p-10 shadow-lg border border-purple-50 text-center flex flex-col items-center relative group hover:-translate-y-2 transition duration-300">
              
              {/* Step number badge */}
              <div className="absolute -top-4 -right-4 bg-primary text-white w-10 h-10 rounded-full flex justify-center items-center text-xl font-bold border-4 border-white shadow-md">
                {step.id}
              </div>

              <div className="bg-purple-50 p-6 rounded-3xl mb-6 group-hover:scale-110 transition duration-300">
                {step.icon}
              </div>
              
              <h3 className="text-2xl font-bold text-gray-900 mb-3">{step.title}</h3>
              <p className="text-gray-500 leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default StepsSection;
