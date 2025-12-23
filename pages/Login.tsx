
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useGlobalState } from '../context/StateContext';
import { AlertCircle, User as UserIcon } from 'lucide-react';

export const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [isRegistering, setIsRegistering] = useState(false);
  const [error, setError] = useState('');
  
  const { dispatch } = useGlobalState();
  const navigate = useNavigate();

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (isRegistering && !name) {
      setError('Please enter your name');
      return;
    }

    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }

    // Mock auth logic
    dispatch({
      type: 'SET_USER',
      payload: { 
        name: isRegistering ? name : email.split('@')[0].charAt(0).toUpperCase() + email.split('@')[0].slice(1), 
        email 
      },
    });
    navigate('/');
  };

  const handleGuestSignIn = () => {
    dispatch({
      type: 'SET_USER',
      payload: { name: 'Guest User', email: 'guest@example.com' },
    });
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center pt-8 px-4">
      <Link to="/" className="text-4xl font-bold text-[#131921] mb-8">amazon<span className="text-[#febd69]">.clone</span></Link>
      
      <div className="w-full max-w-[350px] space-y-4">
        <div className="p-6 border rounded-lg shadow-sm space-y-4">
          <h1 className="text-2xl font-bold">{isRegistering ? 'Create Account' : 'Sign In'}</h1>
          
          {error && (
            <div className="p-3 bg-red-50 border border-red-200 text-red-600 text-xs rounded-md flex items-center gap-2">
              <AlertCircle size={14} /> {error}
            </div>
          )}

          <form onSubmit={handleAuth} className="space-y-3">
            {isRegistering && (
              <div className="space-y-1">
                <label className="text-xs font-bold block">Your name</label>
                <input
                  type="text"
                  className="w-full p-2 border rounded focus:border-orange-500 focus:ring-1 focus:ring-orange-500 outline-none text-sm"
                  placeholder="First and last name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
            )}
            
            <div className="space-y-1">
              <label className="text-xs font-bold block">Email or mobile phone number</label>
              <input
                type="email"
                className="w-full p-2 border rounded focus:border-orange-500 focus:ring-1 focus:ring-orange-500 outline-none text-sm"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between items-center">
                <label className="text-xs font-bold block">Password</label>
                {!isRegistering && <span className="text-xs text-blue-600 hover:underline hover:text-orange-600 cursor-pointer">Forgot password?</span>}
              </div>
              <input
                type="password"
                className="w-full p-2 border rounded focus:border-orange-500 focus:ring-1 focus:ring-orange-500 outline-none text-sm"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button
              type="submit"
              className="w-full amazon-yellow amazon-yellow-hover py-2 rounded-md font-medium text-sm shadow-sm transition-all"
            >
              {isRegistering ? 'Create your Amazon account' : 'Sign-In'}
            </button>
          </form>

          <div className="relative flex items-center py-2">
            <div className="flex-grow border-t border-gray-200"></div>
            <span className="flex-shrink mx-2 text-[10px] text-gray-400 uppercase font-bold tracking-wider">OR</span>
            <div className="flex-grow border-t border-gray-200"></div>
          </div>

          <button
            onClick={handleGuestSignIn}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-md font-bold text-sm shadow-sm transition-all flex items-center justify-center gap-2"
          >
            <UserIcon size={18} /> Sign in as Guest
          </button>

          <p className="text-[11px] text-gray-600 leading-tight pt-2">
            By continuing, you agree to Amazon Clone's <span className="text-blue-600 hover:underline cursor-pointer">Conditions of Use</span> and <span className="text-blue-600 hover:underline cursor-pointer">Privacy Notice</span>.
          </p>
        </div>

        <div className="space-y-4">
          <div className="relative flex items-center py-2">
            <div className="flex-grow border-t border-gray-200"></div>
            <span className="flex-shrink mx-4 text-xs text-gray-400">
              {isRegistering ? 'Already have an account?' : 'New to Amazon Clone?'}
            </span>
            <div className="flex-grow border-t border-gray-200"></div>
          </div>

          <button
            onClick={() => setIsRegistering(!isRegistering)}
            className="w-full bg-gray-100 hover:bg-gray-200 border rounded-md py-2 text-sm shadow-sm transition-all"
          >
            {isRegistering ? 'Sign in instead' : 'Create your Amazon account'}
          </button>
        </div>
      </div>

      <footer className="mt-20 border-t w-full max-w-lg py-8 space-y-4 text-center">
         <div className="flex justify-center gap-8 text-xs text-blue-600">
            <span className="hover:underline cursor-pointer">Conditions of Use</span>
            <span className="hover:underline cursor-pointer">Privacy Notice</span>
            <span className="hover:underline cursor-pointer">Help</span>
         </div>
         <p className="text-[10px] text-gray-500">© 1996-2024, AmazonClone.com, Inc. or its affiliates</p>
      </footer>
    </div>
  );
};
