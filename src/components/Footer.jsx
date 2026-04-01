import React from 'react';
import { FaYoutube, FaFacebookF, FaXTwitter } from 'react-icons/fa6';

const Footer = () => {
  return (
    <>
      {/* Pre-Footer Action Banner */}
      <section className="bg-primary text-white py-20 px-8 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">
            Ready To Transform Your Workflow?
          </h2>
          <p className="text-purple-100 text-lg mb-8 max-w-2xl mx-auto">
            Join thousands of professionals who are already using DigiTools to work smarter. Start your free trial today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
             <button className="px-8 py-3.5 bg-white text-primary font-bold rounded-full hover:bg-gray-100 transition shadow-lg shrink-0">
               Explore Products
             </button>
             <button className="px-8 py-3.5 border-2 border-purple-300 text-white font-bold rounded-full hover:bg-purple-800 transition shrink-0">
               View Pricing
             </button>
          </div>
        </div>
      </section>

      {/* Main Footer strictly following Figma Design */}
      <footer className="bg-[#0f172a] text-gray-400 py-16 px-8 font-sans">
        <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row justify-between items-start gap-12 border-b border-gray-700/50 pb-12 mb-8">
          
          {/* Column 1: Brand */}
          <div className="max-w-[280px]">
            <h3 className="text-white text-2xl font-extrabold mb-4 tracking-wide">DigiTools</h3>
            <p className="text-sm leading-relaxed text-gray-400">
              Premium digital tools for creators, professionals, and businesses. Work smarter with our suite of powerful tools.
            </p>
          </div>
          
          {/* Column 2: Product */}
          <div className="md:px-2">
            <h4 className="text-white text-base font-semibold mb-6">Product</h4>
            <ul className="space-y-4 text-sm font-medium">
              <li><a href="#" className="hover:text-white transition">Features</a></li>
              <li><a href="#" className="hover:text-white transition">Pricing</a></li>
              <li><a href="#" className="hover:text-white transition">Templates</a></li>
              <li><a href="#" className="hover:text-white transition">Integrations</a></li>
            </ul>
          </div>

          {/* Column 3: Company */}
          <div className="md:px-2">
            <h4 className="text-white text-base font-semibold mb-6">Company</h4>
            <ul className="space-y-4 text-sm font-medium">
              <li><a href="#" className="hover:text-white transition">About</a></li>
              <li><a href="#" className="hover:text-white transition">Blog</a></li>
              <li><a href="#" className="hover:text-white transition">Careers</a></li>
              <li><a href="#" className="hover:text-white transition">Press</a></li>
            </ul>
          </div>

          {/* Column 4: Resources */}
          <div className="md:px-2">
            <h4 className="text-white text-base font-semibold mb-6">Resources</h4>
            <ul className="space-y-4 text-sm font-medium">
              <li><a href="#" className="hover:text-white transition">Documentation</a></li>
              <li><a href="#" className="hover:text-white transition">Help Center</a></li>
              <li><a href="#" className="hover:text-white transition">Community</a></li>
              <li><a href="#" className="hover:text-white transition">Contact</a></li>
            </ul>
          </div>

          {/* Column 5: Social Links */}
          <div className="md:px-2">
            <h4 className="text-white text-base font-semibold mb-6">Social Links</h4>
            <div className="flex space-x-3">
              <a href="#" className="bg-white text-gray-900 w-8 h-8 rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition shadow-sm">
                <FaYoutube size={14} />
              </a>
              <a href="#" className="bg-white text-gray-900 w-8 h-8 rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition shadow-sm">
                <FaFacebookF size={14} />
              </a>
              <a href="#" className="bg-white text-gray-900 w-8 h-8 rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition shadow-sm">
                <FaXTwitter size={14} />
              </a>
            </div>
          </div>

        </div>
        
        {/* Bottom Section */}
        <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row justify-between items-center text-xs font-medium text-gray-500 pt-2">
           <p>© 2026 DigiTools. All rights reserved.</p>
           <div className="flex space-x-8 mt-4 md:mt-0">
             <a href="#" className="hover:text-white transition text-gray-500">Privacy Policy</a>
             <a href="#" className="hover:text-white transition text-gray-500">Terms of Service</a>
             <a href="#" className="hover:text-white transition text-gray-500">Cookies</a>
           </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
