import React from 'react';
import ProductCard from './ProductCard';
import Cart from './Cart';
import productsData from '../data/products.json';

const MainSection = ({ activeTab, toggleTab, cartItems, addToCart, removeFromCart, checkout }) => {
  return (
    <section className="py-20 px-8 bg-gray-50" id="products">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight">
            Premium Digital Tools
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            Choose from our curated collection of premium digital products designed to boost your productivity and creativity.
          </p>
        </div>

        {/* Toggle Buttons */}
        <div className="flex justify-center mb-16">
          <div className="bg-white p-2 rounded-full shadow-md flex items-center border border-gray-100">
            <button 
              onClick={() => toggleTab('products')}
              className={`px-8 py-3 rounded-full font-bold transition-all duration-300 ${
                activeTab === 'products' 
                ? 'bg-primary text-white shadow-lg shadow-purple-200' 
                : 'text-gray-500 hover:text-gray-800'
              }`}
            >
              Products
            </button>
            <button 
              onClick={() => toggleTab('cart')}
              className={`px-8 py-3 rounded-full font-bold transition-all duration-300 flex items-center gap-2 ${
                activeTab === 'cart' 
                ? 'bg-primary text-white shadow-lg shadow-purple-200' 
                : 'text-gray-500 hover:text-gray-800'
              }`}
            >
              Cart 
              {cartItems.length > 0 && (
                <span className={`px-2 py-0.5 rounded-full text-xs bg-opacity-20 ${activeTab==='cart' ? 'bg-white text-white' : 'bg-primary text-primary'}`}>
                  {cartItems.length}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Content Tabs */}
        {activeTab === 'products' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {productsData.map((product) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                addToCart={addToCart} 
              />
            ))}
          </div>
        ) : (
          <Cart 
            cartItems={cartItems} 
            removeFromCart={removeFromCart} 
            checkout={checkout} 
          />
        )}

      </div>
    </section>
  );
};

export default MainSection;
