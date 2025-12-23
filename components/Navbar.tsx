
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useGlobalState } from '../context/StateContext';
import { ShoppingCart, Search, User as UserIcon, LogOut, Sun, Moon, Menu, ChevronDown, Sparkles, CloudSync, CheckCircle2 } from 'lucide-react';

interface NavbarProps {
  onSearch: (query: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onSearch }) => {
  const { state, dispatch } = useGlobalState();
  const [searchInput, setSearchInput] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchInput);
    navigate('/');
  };

  const handleLogout = () => {
    dispatch({ type: 'SET_USER', payload: null });
    navigate('/');
  };

  const cartCount = state.cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <nav className="amazon-header text-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16 gap-4">
        {/* Logo */}
        <div className="flex items-center gap-4">
          <Link to="/" className="flex items-center gap-1 hover:border border-white p-1 shrink-0">
            <span className="text-2xl font-bold tracking-tight">amazon</span>
            <span className="text-amazon-yellow text-sm pt-2">.clone</span>
          </Link>

          {/* Sync Status - Visual representation of backend connectivity */}
          <div className="hidden lg:flex items-center gap-2 px-3 py-1 bg-[#232f3e] rounded-full border border-gray-700">
             {state.isSyncing ? (
               <div className="flex items-center gap-2">
                 <div className="w-2 h-2 bg-amazon-yellow rounded-full animate-pulse"></div>
                 <span className="text-[10px] font-bold text-gray-300 uppercase tracking-tighter">Syncing...</span>
               </div>
             ) : (
               <div className="flex items-center gap-2">
                 <CheckCircle2 size={12} className="text-green-500" />
                 <span className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">Backend Online</span>
               </div>
             )}
          </div>
        </div>

        {/* Search Bar - Desktop */}
        <form onSubmit={handleSearch} className="hidden md:flex flex-grow max-w-2xl bg-white rounded-md overflow-hidden">
          <input
            type="text"
            placeholder="Search products..."
            className="flex-grow p-2 text-black outline-none"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
          />
          <button type="submit" className="amazon-yellow amazon-yellow-hover p-3 text-black">
            <Search size={20} />
          </button>
        </form>

        {/* Action Links */}
        <div className="flex items-center gap-4">
          <Link 
            to="/magic-studio" 
            className="hidden lg:flex items-center gap-1.5 hover:text-amazon-yellow p-1 hover:border border-white transition-all text-xs font-bold"
          >
            <Sparkles size={16} /> Magic Studio
          </Link>

          <button
            onClick={() => dispatch({ type: 'TOGGLE_DARK_MODE' })}
            className="hover:text-amazon-yellow transition-colors p-2"
          >
            {state.darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          {/* Account & Lists Dropdown */}
          <div className="relative group hidden sm:block">
            <div 
              className="flex flex-col cursor-pointer hover:border border-white p-1"
              onClick={() => !state.user && navigate('/login')}
            >
              <span className="text-xs">Hello, {state.user ? state.user.name : 'Sign in'}</span>
              <div className="flex items-center gap-1">
                <span className="text-sm font-bold">Account & Lists</span>
                <ChevronDown size={14} className="text-gray-400" />
              </div>
            </div>

            {/* Dropdown Menu */}
            <div className="absolute top-full right-0 mt-0 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-[100]">
              <div className="bg-white text-black w-64 rounded-sm shadow-xl border border-gray-200 p-4">
                {!state.user ? (
                  <div className="flex flex-col items-center gap-2 border-b pb-4">
                    <button 
                      onClick={() => navigate('/login')}
                      className="amazon-yellow amazon-yellow-hover w-full py-1.5 rounded-md text-sm font-bold shadow-sm"
                    >
                      Sign in
                    </button>
                    <p className="text-[11px]">New customer? <Link to="/login" className="text-blue-600 hover:text-orange-600 hover:underline">Start here.</Link></p>
                  </div>
                ) : (
                  <div className="border-b pb-3 mb-3">
                    <p className="text-xs font-bold text-gray-500 uppercase tracking-wide">Your Account</p>
                    <p className="text-sm font-bold mt-1">{state.user.name}</p>
                    <p className="text-xs text-gray-500 truncate">{state.user.email}</p>
                  </div>
                )}
                
                <div className="grid grid-cols-1 gap-2 pt-1 text-sm">
                  <Link to="/magic-studio" className="hover:text-orange-600 hover:underline flex items-center gap-2 text-blue-600 font-bold">
                    <Sparkles size={14} /> AI Product Studio
                  </Link>
                  <Link to="/" className="hover:text-orange-600 hover:underline">Your Account</Link>
                  <Link to="/" className="hover:text-orange-600 hover:underline">Your Orders</Link>
                  <Link to="/" className="hover:text-orange-600 hover:underline">Your Lists</Link>
                  <Link to="/" className="hover:text-orange-600 hover:underline">Your Recommendations</Link>
                  {state.user && (
                    <button 
                      onClick={handleLogout}
                      className="text-left border-t mt-2 pt-2 text-red-600 font-bold hover:text-red-700 flex items-center gap-2"
                    >
                      <LogOut size={16} /> Sign Out
                    </button>
                  )}
                </div>
              </div>
              {/* Tooltip Arrow */}
              <div className="absolute top-1 right-10 w-3 h-3 bg-white rotate-45 border-l border-t border-gray-200"></div>
            </div>
          </div>

          <Link to="/cart" className="flex items-center gap-1 hover:border border-white p-1 relative group/cart">
            <ShoppingCart size={30} />
            <span className="absolute top-0 right-7 bg-amazon-yellow text-black text-xs font-bold px-1.5 py-0.5 rounded-full border border-[#131921]">
              {cartCount}
            </span>
            <span className="text-sm font-bold mt-2 hidden lg:block">Cart</span>
            {state.isSyncing && <CloudSync size={16} className="absolute -bottom-1 -right-1 text-amazon-yellow animate-bounce" />}
          </Link>

          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            <Menu size={24} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-[#232f3e] p-4 flex flex-col gap-4 border-t border-gray-700">
          <form onSubmit={handleSearch} className="flex bg-white rounded-md overflow-hidden">
            <input
              type="text"
              placeholder="Search..."
              className="flex-grow p-2 text-black outline-none"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
            />
            <button type="submit" className="amazon-yellow p-2 text-black">
              <Search size={20} />
            </button>
          </form>
          <div className="flex flex-col gap-3 pt-2">
            <Link to="/magic-studio" className="text-sm font-bold flex items-center gap-2 text-amazon-yellow" onClick={() => setIsMenuOpen(false)}>
              <Sparkles size={20} /> AI Magic Studio
            </Link>
            {!state.user ? (
               <Link to="/login" className="text-sm font-bold flex items-center gap-2" onClick={() => setIsMenuOpen(false)}>
                <UserIcon size={20} /> Sign In
               </Link>
            ) : (
               <div className="flex flex-col gap-1 border-b border-gray-700 pb-2">
                  <span className="text-sm font-bold">Hi, {state.user.name}</span>
                  <span className="text-xs text-gray-400">{state.user.email}</span>
                  <button onClick={handleLogout} className="text-left text-sm text-red-400 mt-2 font-bold">Sign Out</button>
               </div>
            )}
            <Link to="/cart" className="text-sm font-bold" onClick={() => setIsMenuOpen(false)}>Shopping Cart</Link>
          </div>
        </div>
      )}
    </nav>
  );
};
