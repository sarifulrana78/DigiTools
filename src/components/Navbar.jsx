import React from 'react';
import { FiShoppingCart } from 'react-icons/fi';

const Navbar = ({ cartCount, toggleTab, activeTab }) => {
  return (
    <nav className="flex justify-between items-center py-4 px-8 bg-white border-b border-gray-100 shadow-sm sticky top-0 z-50">
      {/* Left Logo */}
      <div className="flex items-center text-primary font-extrabold text-2xl tracking-wide">
        DigiTools
      </div>

      {/* Center Links */}
      <div className="hidden md:flex space-x-8 text-sm font-medium text-gray-600">
        <button 
          onClick={() => toggleTab('products')} 
          className={`hover:text-primary transition ${activeTab === 'products' ? 'text-primary font-bold' : ''}`}
        >
          Products
        </button>
        <a href="#features" className="hover:text-primary transition">Features</a>
        <a href="#pricing" className="hover:text-primary transition">Pricing</a>
        <a href="#testimonials" className="hover:text-primary transition">Testimonials</a>
        <a href="#faq" className="hover:text-primary transition">FAQ</a>
      </div>

      {/* Right Content */}
      <div className="flex items-center space-x-6">
        <button 
          onClick={() => toggleTab('cart')}
          className="relative text-gray-500 hover:text-primary transition"
        >
          <FiShoppingCart size={22} />
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-primary text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center shadow-md">
              {cartCount}
            </span>
          )}
        </button>

        <div className="hidden md:flex items-center space-x-3">
          <button className="text-sm font-medium text-gray-700 hover:text-primary transition">Login</button>
          <button className="px-5 py-2 bg-primary text-white text-sm font-semibold rounded-full hover:bg-purple-700 transition shadow-lg shadow-purple-200">
            Get Started
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
