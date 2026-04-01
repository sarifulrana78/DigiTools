import React from 'react';
import * as Icons from 'react-icons/fi';

const Cart = ({ cartItems, removeFromCart, checkout }) => {
  const totalPrice = cartItems.reduce((acc, item) => acc + item.price, 0);

  if (cartItems.length === 0) {
    return (
      <div className="text-center py-20 text-gray-500 border-2 border-dashed border-gray-200 rounded-3xl">
        <Icons.FiShoppingCart size={48} className="mx-auto mb-4 text-gray-300" />
        <h3 className="text-xl font-semibold mb-2">Your cart is empty</h3>
        <p>Go back to products and add some amazing tools!</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto border border-gray-200 rounded-3xl p-8 bg-white shadow-xl">
      <h2 className="text-2xl font-bold mb-8">Your Cart</h2>
      
      <div className="space-y-4 mb-8">
        {cartItems.map((item, index) => {
          const Icon = Icons[item.icon] || Icons.FiBox;
          return (
            <div key={index} className="flex items-center justify-between p-4 bg-gray-50 border border-gray-100 rounded-2xl hover:bg-gray-100 transition">
              <div className="flex items-center gap-4">
                <div className="bg-white p-3 rounded-xl shadow-sm border border-gray-100">
                  <Icon size={24} className="text-primary"/>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">{item.name}</h4>
                  <span className="text-primary font-bold">${item.price}</span>
                </div>
              </div>
              <button 
                onClick={() => removeFromCart(index)}
                className="text-red-500 hover:text-red-700 font-semibold px-4 py-2 text-sm"
              >
                Remove
              </button>
            </div>
          );
        })}
      </div>

      {/* Cart Summary Header */}
      <div className="flex justify-between items-center py-4 border-t border-gray-200 pt-6">
        <span className="text-gray-500 font-medium text-lg">Total:</span>
        <span className="text-3xl font-extrabold text-gray-900">${totalPrice}</span>
      </div>

      <button 
        onClick={checkout}
        className="mt-6 w-full py-4 bg-primary text-white text-lg font-bold rounded-2xl hover:bg-purple-700 transition shadow-lg shadow-purple-200"
      >
        Proceed To Checkout
      </button>

    </div>
  );
};

export default Cart;
