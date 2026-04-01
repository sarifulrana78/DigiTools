import React from 'react';

const Stats = () => {
  return (
    <section className="bg-primary text-white py-12 px-8">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-purple-400">
        
        <div className="py-4 font-sans">
          <h2 className="text-4xl md:text-5xl font-bold mb-2">50K+</h2>
          <p className="text-purple-200">Active Users</p>
        </div>

        <div className="py-4">
          <h2 className="text-4xl md:text-5xl font-bold mb-2">200+</h2>
          <p className="text-purple-200">Premium Tools</p>
        </div>

        <div className="py-4">
          <h2 className="text-4xl md:text-5xl font-bold mb-2">4.9</h2>
          <p className="text-purple-200">Rating</p>
        </div>

      </div>
    </section>
  );
};

export default Stats;
