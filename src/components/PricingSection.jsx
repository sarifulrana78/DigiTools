import React from 'react';
import { FiCheck } from 'react-icons/fi';

const PricingSection = () => {
  return (
    <section className="py-24 bg-gray-50" id="pricing">
      <div className="max-w-7xl mx-auto px-8">
        
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight">
            Simple, Transparent Pricing
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            Choose the clear-cut plans designed to grow with your needs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center max-w-6xl mx-auto">
          
          {/* Starter Plan */}
          <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm flex flex-col h-full">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Starter</h3>
            <p className="text-gray-500 text-sm mb-6">Perfect for getting started</p>
            <div className="text-4xl font-extrabold text-gray-900 mb-8">$0<span className="text-lg text-gray-500 font-medium">/month</span></div>
            <ul className="space-y-4 mb-8 flex-grow">
              <li className="flex items-center text-gray-600"><FiCheck className="text-green-500 mr-3 shrink-0" /> Access to 3 free tools</li>
              <li className="flex items-center text-gray-600"><FiCheck className="text-green-500 mr-3 shrink-0" /> Basic templates</li>
              <li className="flex items-center text-gray-600"><FiCheck className="text-green-500 mr-3 shrink-0" /> Community support</li>
              <li className="flex items-center text-gray-600"><FiCheck className="text-green-500 mr-3 shrink-0" /> 1 project per month</li>
            </ul>
            <button className="w-full py-3 rounded-xl font-bold text-primary border-2 border-primary hover:bg-purple-50 transition">Get Started Free</button>
          </div>

          {/* Pro Plan (Active) */}
          <div className="bg-primary text-white rounded-3xl p-8 shadow-2xl transform md:-translate-y-4 border-4 border-purple-200 relative flex flex-col h-full">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-yellow-400 text-yellow-900 text-xs font-black uppercase tracking-widest py-1.5 px-4 rounded-full">
              Most Popular
            </div>
            <h3 className="text-2xl font-bold mb-2">Pro</h3>
            <p className="text-purple-200 text-sm mb-6">Best for professionals</p>
            <div className="text-4xl font-extrabold mb-8">$29<span className="text-lg font-medium text-purple-200">/month</span></div>
            <ul className="space-y-4 mb-8 flex-grow">
              <li className="flex items-center"><FiCheck className="text-yellow-400 mr-3 shrink-0" /> Access to all premium tools</li>
              <li className="flex items-center"><FiCheck className="text-yellow-400 mr-3 shrink-0" /> Unlimited templates</li>
              <li className="flex items-center"><FiCheck className="text-yellow-400 mr-3 shrink-0" /> Priority support</li>
              <li className="flex items-center"><FiCheck className="text-yellow-400 mr-3 shrink-0" /> Unlimited projects</li>
              <li className="flex items-center"><FiCheck className="text-yellow-400 mr-3 shrink-0" /> Cloud sync</li>
              <li className="flex items-center"><FiCheck className="text-yellow-400 mr-3 shrink-0" /> Advanced analytics</li>
            </ul>
            <button className="w-full py-3 rounded-xl font-bold bg-white text-primary hover:bg-gray-50 transition shadow-lg">Start Pro Trial</button>
          </div>

          {/* Enterprise Plan */}
          <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm flex flex-col h-full">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Enterprise</h3>
            <p className="text-gray-500 text-sm mb-6">For teams and businesses</p>
            <div className="text-4xl font-extrabold text-gray-900 mb-8">$99<span className="text-lg text-gray-500 font-medium">/month</span></div>
            <ul className="space-y-4 mb-8 flex-grow">
              <li className="flex items-center text-gray-600"><FiCheck className="text-green-500 mr-3 shrink-0" /> Everything in Pro</li>
              <li className="flex items-center text-gray-600"><FiCheck className="text-green-500 mr-3 shrink-0" /> Team collaboration</li>
              <li className="flex items-center text-gray-600"><FiCheck className="text-green-500 mr-3 shrink-0" /> Custom integrations</li>
              <li className="flex items-center text-gray-600"><FiCheck className="text-green-500 mr-3 shrink-0" /> Dedicated support</li>
              <li className="flex items-center text-gray-600"><FiCheck className="text-green-500 mr-3 shrink-0" /> SLA guarantees</li>
              <li className="flex items-center text-gray-600"><FiCheck className="text-green-500 mr-3 shrink-0" /> Custom branding</li>
            </ul>
            <button className="w-full py-3 rounded-xl font-bold text-primary border-2 border-primary hover:bg-purple-50 transition">Contact Sales</button>
          </div>

        </div>
      </div>
    </section>
  );
};

export default PricingSection;
