import React from 'react';
import * as Icons from 'react-icons/fi'; // Import all icons

const ProductCard = ({ product, addToCart }) => {
  // Dynamically get the icon component from react-icons based on string name
  const IconComponent = Icons[product.icon] || Icons.FiBox;

  // Decide badge styling based on tagType
  const badgeStyles = {
    warning: "bg-yellow-100 text-yellow-800",
    danger: "bg-red-100 text-red-800",
    success: "bg-green-100 text-green-800",
    primary: "bg-blue-100 text-blue-800",
  };

  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 hover:shadow-xl transition duration-300 flex flex-col h-full group">
      
      <div className="flex justify-between items-start mb-4">
        <div className="bg-gray-50 p-3 rounded-2xl group-hover:bg-primary group-hover:text-white transition">
           <IconComponent size={24} />
        </div>
        <span className={`text-xs px-3 py-1 rounded-full font-bold ${badgeStyles[product.tagType] || 'bg-gray-100'}`}>
          {product.tag}
        </span>
      </div>

      <h3 className="text-xl font-bold text-gray-900 mb-2">{product.name}</h3>
      <p className="text-gray-500 text-sm flex-grow mb-6">{product.description}</p>
      
      <div className="flex items-end mb-6">
        <span className="text-3xl font-extrabold text-gray-900">${product.price}</span>
        <span className="text-gray-500 text-sm mb-1 ml-1">/{product.period}</span>
      </div>

      <ul className="space-y-3 mb-8 flex-grow">
        {product.features.map((feature, index) => (
          <li key={index} className="flex items-center text-sm text-gray-600">
            <Icons.FiCheck className="text-green-500 mr-2" size={18} />
            {feature}
          </li>
        ))}
      </ul>

      <button 
        onClick={() => addToCart(product)}
        className="w-full bg-primary text-white py-3 rounded-xl font-semibold hover:bg-purple-700 transition"
      >
        Buy Now
      </button>

    </div>
  );
};

export default ProductCard;
