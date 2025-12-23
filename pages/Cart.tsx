
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useGlobalState } from '../context/StateContext';
import { Trash2, Plus, Minus, ShoppingBag, Heart, ShoppingCart, Loader2, CloudSync } from 'lucide-react';
import { MOCK_PRODUCTS } from '../constants';
import { mockApi } from '../services/api';

export const Cart: React.FC = () => {
  const { state, dispatch } = useGlobalState();
  const [localSyncing, setLocalSyncing] = useState<number | null>(null);

  const handleUpdateQuantity = async (id: number, quantity: number) => {
    if (quantity < 1) return;
    setLocalSyncing(id);
    dispatch({ type: 'SET_SYNCING', payload: true });
    
    try {
      const updatedCart = await mockApi.updateQuantity(id, quantity);
      dispatch({ type: 'SET_CART', payload: updatedCart });
    } finally {
      setLocalSyncing(null);
      dispatch({ type: 'SET_SYNCING', payload: false });
    }
  };

  const handleRemove = async (id: number) => {
    setLocalSyncing(id);
    dispatch({ type: 'SET_SYNCING', payload: true });
    try {
      const updatedCart = await mockApi.removeFromCart(id);
      dispatch({ type: 'SET_CART', payload: updatedCart });
      dispatch({ type: 'ADD_NOTIFICATION', payload: "Item removed from your cloud account." });
    } finally {
      setLocalSyncing(null);
      dispatch({ type: 'SET_SYNCING', payload: false });
    }
  };

  const handleSaveForLater = async (id: number) => {
    setLocalSyncing(id);
    dispatch({ type: 'SET_SYNCING', payload: true });
    try {
      const { cart, saved } = await mockApi.saveForLater(id);
      dispatch({ type: 'SET_CART', payload: cart });
      dispatch({ type: 'SET_SAVED_ITEMS', payload: saved });
      dispatch({ type: 'ADD_NOTIFICATION', payload: "Synced to Save for Later." });
    } finally {
      setLocalSyncing(null);
      dispatch({ type: 'SET_SYNCING', payload: false });
    }
  };

  const subtotal = state.cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const itemCount = state.cart.reduce((acc, item) => acc + item.quantity, 0);

  const isEmpty = state.cart.length === 0 && state.savedItems.length === 0;

  if (isEmpty && !state.isSyncing) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <div className="bg-white p-12 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center">
          <div className="w-32 h-32 bg-gray-100 rounded-full flex items-center justify-center mb-6">
            <ShoppingBag size={64} className="text-gray-300" />
          </div>
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Your Cart is empty</h2>
          <p className="text-gray-500 mb-8 max-w-md">Your Shopping Cart lives to serve. Give it purpose — fill it with groceries, clothing, household supplies, electronics, and more.</p>
          <Link
            to="/"
            className="amazon-yellow amazon-yellow-hover px-8 py-3 rounded-lg font-bold transition-all shadow-md hover:shadow-lg"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      {/* Sync Status Overlay for small UX touch */}
      {state.isSyncing && !localSyncing && (
        <div className="bg-blue-600 text-white text-[10px] py-1 px-4 fixed top-16 left-0 right-0 z-40 text-center font-bold uppercase tracking-widest flex items-center justify-center gap-2">
          <Loader2 size={12} className="animate-spin" /> Synchronizing with cloud backend...
        </div>
      )}

      <div className="flex flex-col lg:flex-row gap-8">
        <div className="flex-grow bg-white p-6 rounded-xl shadow-sm border border-gray-100 relative">
          {state.isSyncing && state.cart.length === 0 && (
             <div className="space-y-6">
                {[1,2,3].map(i => (
                  <div key={i} className="flex gap-6 animate-pulse">
                    <div className="w-32 h-32 bg-gray-200 rounded"></div>
                    <div className="flex-grow space-y-4">
                      <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                      <div className="h-4 bg-gray-200 rounded w-1/4"></div>
                    </div>
                  </div>
                ))}
             </div>
          )}

          <div className="flex justify-between items-end border-b pb-4 mb-6">
            <h1 className="text-3xl font-bold">Shopping Cart</h1>
            <span className="text-sm text-gray-500 font-medium">Price</span>
          </div>

          {state.cart.length > 0 ? (
            <div className="space-y-6">
              {state.cart.map((item) => (
                <div key={item.id} className={`flex flex-col sm:flex-row gap-6 border-b pb-6 last:border-0 transition-opacity ${localSyncing === item.id ? 'opacity-50' : 'opacity-100'}`}>
                  <Link to={`/product/${item.id}`} className="w-full sm:w-32 h-32 flex items-center justify-center bg-gray-50 rounded-lg p-2 overflow-hidden shrink-0">
                    <img src={item.image} alt={item.title} className="max-h-full max-w-full object-contain mix-blend-multiply" />
                  </Link>
                  
                  <div className="flex-grow space-y-2">
                    <div className="flex items-start justify-between">
                       <Link to={`/product/${item.id}`} className="text-lg font-bold hover:text-blue-600 line-clamp-2">{item.title}</Link>
                       {localSyncing === item.id && <Loader2 size={16} className="animate-spin text-amazon-yellow" />}
                    </div>
                    <p className="text-sm text-green-700 font-bold">In Stock</p>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-2">
                      <div className="flex items-center border rounded-lg bg-gray-50 shadow-inner">
                        <button
                          disabled={localSyncing !== null}
                          onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                          className="p-1.5 hover:bg-gray-200 transition-colors rounded-l-lg"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="px-4 py-1 text-sm font-bold min-w-[40px] text-center">{item.quantity}</span>
                        <button
                          disabled={localSyncing !== null}
                          onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                          className="p-1.5 hover:bg-gray-200 transition-colors rounded-r-lg"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                      <div className="flex items-center gap-4 text-xs font-medium text-blue-600">
                        <button disabled={localSyncing !== null} onClick={() => handleRemove(item.id)} className="hover:underline flex items-center gap-1">
                          <Trash2 size={14} className="text-gray-400" /> Delete
                        </button>
                        <span className="w-px h-3 bg-gray-300"></span>
                        <button disabled={localSyncing !== null} onClick={() => handleSaveForLater(item.id)} className="hover:underline flex items-center gap-1">
                          <Heart size={14} className="text-gray-400" /> Save for later
                        </button>
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <span className="text-xl font-bold">${(item.price * item.quantity).toFixed(2)}</span>
                    {item.quantity > 1 && (
                      <p className="text-xs text-gray-500 mt-1">${item.price.toFixed(2)} each</p>
                    )}
                  </div>
                </div>
              ))}
              <div className="text-right pt-6 border-t mt-6">
                <span className="text-lg">Subtotal ({itemCount} items): <span className="font-bold text-xl">${subtotal.toFixed(2)}</span></span>
              </div>
            </div>
          ) : (
            !state.isSyncing && (
              <div className="py-10 text-center space-y-4">
                <p className="text-gray-500 italic">Your active shopping cart is empty.</p>
                <Link to="/" className="text-blue-600 font-bold hover:underline">Shop today's deals</Link>
              </div>
            )
          )}
        </div>

        {state.cart.length > 0 && (
          <div className="w-full lg:w-80 shrink-0">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 sticky top-24 space-y-4">
              <div className="flex items-center gap-2 text-green-700 text-sm font-medium">
                 <div className="w-5 h-5 bg-green-700 rounded-full flex items-center justify-center">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                 </div>
                 Cloud verified for FREE Shipping
              </div>
              
              <div className="text-xl">
                Subtotal ({itemCount} items): <br />
                <span className="font-bold text-2xl">${subtotal.toFixed(2)}</span>
              </div>

              <div className="flex items-center gap-2">
                <input type="checkbox" id="gift" className="accent-amazon-yellow w-4 h-4" />
                <label htmlFor="gift" className="text-sm cursor-pointer">This order contains a gift</label>
              </div>

              <Link
                to="/checkout"
                className="w-full amazon-yellow amazon-yellow-hover py-3 rounded-lg font-bold text-center block shadow-sm hover:shadow-md transition-all active:scale-95"
              >
                Proceed to Checkout
              </Link>
              
              <div className="flex items-center justify-center gap-2 text-[10px] text-gray-400 font-bold uppercase pt-2">
                 <CloudSync size={12} /> Encrypted Sync Active
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Save For Later Section */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <h2 className="text-2xl font-bold border-b pb-4 mb-6">
          Saved for later ({state.savedItems.length} items)
        </h2>
        
        {state.savedItems.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {state.savedItems.map((item) => (
              <div key={item.id} className="flex gap-4 p-4 border rounded-lg hover:shadow-sm transition-shadow">
                <div className="w-24 h-24 shrink-0 flex items-center justify-center bg-gray-50 rounded">
                  <img src={item.image} className="max-h-full max-w-full object-contain" />
                </div>
                <div className="flex-grow flex flex-col justify-between">
                  <div>
                    <Link to={`/product/${item.id}`} className="text-sm font-bold line-clamp-2 hover:text-blue-600">{item.title}</Link>
                    <p className="text-lg font-bold mt-1 text-red-700">${item.price}</p>
                    <p className="text-xs text-green-700 font-bold">In Stock</p>
                  </div>
                  <div className="flex flex-col gap-2 mt-3">
                    <button 
                      onClick={() => dispatch({ type: 'MOVE_TO_CART', payload: item.id })}
                      className="text-xs font-bold border border-gray-300 py-1.5 rounded-md hover:bg-gray-50 flex items-center justify-center gap-2"
                    >
                      <ShoppingCart size={14} /> Move to Cart
                    </button>
                    <button 
                      onClick={() => dispatch({ type: 'REMOVE_FROM_SAVED', payload: item.id })}
                      className="text-xs text-blue-600 hover:underline text-left font-medium"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 py-4 italic">No items saved for later yet.</p>
        )}
      </div>
    </div>
  );
};
