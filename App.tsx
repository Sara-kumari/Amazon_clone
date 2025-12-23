
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { StateProvider, useGlobalState } from './context/StateContext';
import { Navbar } from './components/Navbar';
import { Home } from './pages/Home';
import { ProductDetail } from './pages/ProductDetail';
import { Cart } from './pages/Cart';
import { Checkout } from './pages/Checkout';
import { Login } from './pages/Login';
import { MagicStudio } from './pages/MagicStudio';
import { Notifications } from './components/Notifications';
import { mockApi } from './services/api';

// Layout component to conditionally show Navbar
const Layout: React.FC<{ children: React.ReactNode; onSearch: (q: string) => void; searchQuery: string }> = ({ 
  children, 
  onSearch, 
  searchQuery 
}) => {
  const { state, dispatch } = useGlobalState();
  const location = useLocation();
  const noNavbarRoutes = ['/login', '/checkout'];
  const showNavbar = !noNavbarRoutes.includes(location.pathname);

  // Initial Data Fetch - Mimic Backend mount
  useEffect(() => {
    const init = async () => {
      dispatch({ type: 'SET_SYNCING', payload: true });
      const cart = await mockApi.fetchCart();
      dispatch({ type: 'SET_CART', payload: cart });
      dispatch({ type: 'SET_SYNCING', payload: false });
    };
    init();
  }, [dispatch]);

  return (
    <div className="min-h-screen flex flex-col transition-colors duration-300">
      {showNavbar && <Navbar onSearch={onSearch} />}
      <main className="flex-grow">
        {children}
      </main>
      <Notifications />
      {showNavbar && (
        <footer className="bg-[#232f3e] text-white py-12 mt-12">
          <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <h4 className="font-bold text-lg">Get to Know Us</h4>
              <ul className="text-sm space-y-2 text-gray-300">
                <li className="hover:underline cursor-pointer">Careers</li>
                <li className="hover:underline cursor-pointer">Blog</li>
                <li className="hover:underline cursor-pointer">About Amazon</li>
                <li className="hover:underline cursor-pointer">Sustainability</li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="font-bold text-lg">Make Money with Us</h4>
              <ul className="text-sm space-y-2 text-gray-300">
                <li className="hover:underline cursor-pointer">Sell on Amazon</li>
                <li className="hover:underline cursor-pointer">Sell on Amazon Business</li>
                <li className="hover:underline cursor-pointer">Become an Affiliate</li>
                <li className="hover:underline cursor-pointer">Advertise Your Products</li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="font-bold text-lg">Payment Products</h4>
              <ul className="text-sm space-y-2 text-gray-300">
                <li className="hover:underline cursor-pointer">Amazon Business Card</li>
                <li className="hover:underline cursor-pointer">Shop with Points</li>
                <li className="hover:underline cursor-pointer">Reload Your Balance</li>
                <li className="hover:underline cursor-pointer">Amazon Currency Converter</li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="font-bold text-lg">Let Us Help You</h4>
              <ul className="text-sm space-y-2 text-gray-300">
                <li className="hover:underline cursor-pointer">Amazon and COVID-19</li>
                <li className="hover:underline cursor-pointer">Your Account</li>
                <li className="hover:underline cursor-pointer">Your Orders</li>
                <li className="hover:underline cursor-pointer">Help</li>
              </ul>
            </div>
          </div>
          <div className="max-w-7xl mx-auto px-4 mt-12 pt-8 border-t border-gray-700 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-1 font-bold">
               <span>amazon</span><span className="text-amazon-yellow">.clone</span>
            </div>
            <div className="text-xs text-gray-400 font-bold flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full"></span> 
              Cloud Backend Sync: Online
            </div>
          </div>
        </footer>
      )}
    </div>
  );
};

const App: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <StateProvider>
      <Router>
        <Layout onSearch={setSearchQuery} searchQuery={searchQuery}>
          <Routes>
            <Route path="/" element={<Home searchQuery={searchQuery} />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/login" element={<Login />} />
            <Route path="/magic-studio" element={<MagicStudio />} />
          </Routes>
        </Layout>
      </Router>
    </StateProvider>
  );
};

export default App;
