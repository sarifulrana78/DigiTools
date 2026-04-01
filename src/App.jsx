import { useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import Navbar from './components/Navbar';
import Banner from './components/Banner';
import Stats from './components/Stats';
import MainSection from './components/MainSection';
import StepsSection from './components/StepsSection';
import PricingSection from './components/PricingSection';
import Footer from './components/Footer';

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [activeTab, setActiveTab] = useState('products');

  const addToCart = (product) => {
    setCartItems([...cartItems, product]);
    toast.success(`${product.name} added to cart!`, {
      position: "bottom-right",
      autoClose: 3000,
    });
  };

  const removeFromCart = (index) => {
    const newCart = [...cartItems];
    const removedItem = newCart.splice(index, 1)[0];
    setCartItems(newCart);
    toast.info(`${removedItem.name} removed from cart.`, {
      position: "bottom-right",
      autoClose: 3000,
    });
  };

  const checkout = () => {
    if (cartItems.length === 0) return;
    setCartItems([]);
    toast.success('Proceeding to checkout! Cart cleared.', {
      position: "bottom-center",
      autoClose: 4000,
    });
    // Set active tab back to products after checkout (optional)
    // setActiveTab('products');
  };

  const toggleTab = (tab) => {
    setActiveTab(tab);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans text-gray-800">
      <Navbar cartCount={cartItems.length} activeTab={activeTab} toggleTab={toggleTab} />
      
      <main className="flex-grow">
        <Banner />
        <Stats />
        <MainSection 
          activeTab={activeTab} 
          toggleTab={toggleTab} 
          cartItems={cartItems} 
          addToCart={addToCart} 
          removeFromCart={removeFromCart} 
          checkout={checkout} 
        />
        <StepsSection />
        <PricingSection />
      </main>

      <Footer />
      
      <ToastContainer />
    </div>
  );
}

export default App;
