import React from 'react';
import { FiPlayCircle } from 'react-icons/fi';
import bannerImg from '../../assets/banner.png';

const Banner = () => {
  return (
    <section className="bg-white px-8 py-16 md:py-24 max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
      {/* Left Side Content */}
      <div className="flex-1 space-y-6">
        <div className="inline-block bg-purple-50 text-primary text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider border border-purple-100">
          ✨ New: AI-Powered Tools Available
        </div>
        
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
          Supercharge Your <br/>
          <span className="text-primary">Digital Workflow</span>
        </h1>
        
        <p className="text-lg text-gray-600 max-w-lg">
          Access premium AI tools, design assets, templates, and productivity software all in one place. Start creating faster today.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 pt-4">
          <button className="px-8 py-3.5 bg-primary text-white font-semibold rounded-full hover:bg-purple-700 transition shadow-lg shadow-purple-200">
            Explore Products
          </button>
          <button className="px-8 py-3.5 flex items-center justify-center gap-2 text-primary font-semibold rounded-full border-2 border-primary hover:bg-purple-50 transition">
            <FiPlayCircle size={20} />
            Watch demo
          </button>
        </div>
      </div>

      {/* Right Side Image */}
      <div className="flex-1 flex justify-center mt-10 md:mt-0 relative w-full h-80 md:h-[450px]">
        <div className="absolute inset-0 rounded-3xl overflow-hidden flex items-center justify-center">
            <img 
              src={bannerImg} 
              alt="Digital Workflow" 
              className="w-full h-full object-cover"
            />
        </div>
      </div>
    </section>
  );
};

export default Banner;
