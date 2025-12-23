
import React, { useState } from 'react';
import { useGlobalState } from '../context/StateContext';
import { useNavigate, Link } from 'react-router-dom';
import { ShieldCheck, Truck, CreditCard, ChevronLeft } from 'lucide-react';

export const Checkout: React.FC = () => {
  const { state, dispatch } = useGlobalState();
  const navigate = useNavigate();
  const [isOrdered, setIsOrdered] = useState(false);

  const subtotal = state.cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shipping = subtotal > 500 ? 0 : 25;
  const tax = subtotal * 0.12;
  const total = subtotal + shipping + tax;

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setIsOrdered(true);
    setTimeout(() => {
      dispatch({ type: 'CLEAR_CART' });
      navigate('/');
    }, 3000);
  };

  if (state.cart.length === 0 && !isOrdered) {
    navigate('/cart');
    return null;
  }

  if (isOrdered) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center space-y-6">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <ShieldCheck size={48} className="text-green-600" />
        </div>
        <h2 className="text-3xl font-bold text-gray-800">Order Placed Successfully!</h2>
        <p className="text-gray-600">Thank you for your purchase. You'll receive a confirmation email shortly. Redirecting you home...</p>
        <div className="w-full bg-gray-200 h-1.5 rounded-full overflow-hidden">
          <div className="bg-green-500 h-full animate-[progress_3s_linear]"></div>
        </div>
        <style>{`@keyframes progress { 0% { width: 0%; } 100% { width: 100%; } }`}</style>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      <header className="bg-white border-b py-4 px-6 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link to="/" className="text-2xl font-bold text-[#131921]">amazon<span className="text-[#febd69]">.clone</span></Link>
          <h1 className="text-2xl font-medium hidden md:block">Checkout ({state.cart.length} items)</h1>
          <ShieldCheck className="text-gray-400" />
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8 flex flex-col lg:flex-row gap-8">
        <div className="flex-grow space-y-6">
          {/* Shipping Section */}
          <section className="bg-white p-6 rounded-lg shadow-sm border space-y-6">
            <div className="flex items-center gap-3 border-b pb-4">
               <span className="w-8 h-8 rounded-full bg-[#131921] text-white flex items-center justify-center font-bold">1</span>
               <h2 className="text-xl font-bold">Shipping address</h2>
            </div>
            
            <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
               <div className="space-y-1">
                 <label className="text-sm font-bold">Full name (First and Last name)</label>
                 <input type="text" className="w-full p-2 border rounded-md outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500" placeholder="John Doe" required />
               </div>
               <div className="space-y-1">
                 <label className="text-sm font-bold">Mobile number</label>
                 <input type="text" className="w-full p-2 border rounded-md outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500" placeholder="+1 (555) 000-0000" />
               </div>
               <div className="md:col-span-2 space-y-1">
                 <label className="text-sm font-bold">Address line 1</label>
                 <input type="text" className="w-full p-2 border rounded-md outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500" placeholder="Street address, P.O. box, company name, c/o" required />
               </div>
               <div className="space-y-1">
                 <label className="text-sm font-bold">City</label>
                 <input type="text" className="w-full p-2 border rounded-md outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500" required />
               </div>
               <div className="space-y-1">
                 <label className="text-sm font-bold">Zip Code</label>
                 <input type="text" className="w-full p-2 border rounded-md outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500" required />
               </div>
            </form>
          </section>

          {/* Payment Section */}
          <section className="bg-white p-6 rounded-lg shadow-sm border space-y-6">
            <div className="flex items-center gap-3 border-b pb-4">
               <span className="w-8 h-8 rounded-full bg-[#131921] text-white flex items-center justify-center font-bold">2</span>
               <h2 className="text-xl font-bold">Payment method</h2>
            </div>
            <div className="p-4 border border-blue-200 bg-blue-50 rounded-lg flex items-start gap-4">
               <CreditCard className="text-blue-600 mt-1" />
               <div className="space-y-2">
                  <p className="font-bold text-sm">Credit or Debit Card</p>
                  <p className="text-xs text-gray-600">Amazon accepts all major credit and cards.</p>
                  <div className="flex gap-4 items-center pt-2">
                     <input type="text" className="w-48 p-2 border rounded text-xs" placeholder="Card number" />
                     <input type="text" className="w-20 p-2 border rounded text-xs" placeholder="MM/YY" />
                     <button type="button" className="text-blue-600 text-xs font-bold hover:underline">Add Card</button>
                  </div>
               </div>
            </div>
          </section>

          {/* Review Items */}
          <section className="bg-white p-6 rounded-lg shadow-sm border space-y-6">
            <div className="flex items-center gap-3 border-b pb-4">
               <span className="w-8 h-8 rounded-full bg-[#131921] text-white flex items-center justify-center font-bold">3</span>
               <h2 className="text-xl font-bold">Review items and shipping</h2>
            </div>
            <div className="space-y-4">
               {state.cart.map(item => (
                 <div key={item.id} className="flex gap-4 py-2 border-b last:border-0 pb-4">
                    <img src={item.image} className="w-16 h-16 object-contain p-1 border rounded bg-white" />
                    <div>
                      <p className="font-bold text-sm line-clamp-1">{item.title}</p>
                      <p className="text-orange-700 font-bold text-sm">${item.price}</p>
                      <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                    </div>
                 </div>
               ))}
            </div>
          </section>
        </div>

        {/* Order Summary Sticky Sidebar */}
        <div className="w-full lg:w-80 shrink-0">
          <div className="bg-white p-6 rounded-lg shadow-sm border sticky top-24 space-y-4">
             <button
               onClick={handlePlaceOrder}
               className="w-full amazon-yellow amazon-yellow-hover py-3 rounded-lg font-bold text-sm shadow-sm transition-all active:scale-95"
             >
               Place your order
             </button>
             <p className="text-[10px] text-gray-500 text-center leading-tight">
               By placing your order, you agree to Amazon Clone's <span className="text-blue-600 hover:underline">privacy notice</span> and <span className="text-blue-600 hover:underline">conditions of use</span>.
             </p>
             
             <hr />
             
             <h3 className="font-bold text-lg">Order Summary</h3>
             <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                   <span className="text-gray-600">Items ({state.cart.length}):</span>
                   <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                   <span className="text-gray-600">Shipping & handling:</span>
                   <span>${shipping.toFixed(2)}</span>
                </div>
                <div className="flex justify-between border-b pb-2">
                   <span className="text-gray-600">Tax (12%):</span>
                   <span>${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between pt-2">
                   <span className="text-xl font-bold text-red-700">Order total:</span>
                   <span className="text-xl font-bold text-red-700">${total.toFixed(2)}</span>
                </div>
             </div>
             
             <div className="bg-gray-50 p-3 rounded border border-dashed text-xs space-y-2">
                <div className="flex items-center gap-2 font-bold">
                   <Truck size={14} className="text-gray-500" />
                   Estimated Delivery
                </div>
                <p className="text-gray-600">Wednesday, May 24th - Friday, May 26th</p>
             </div>
          </div>
        </div>
      </main>
    </div>
  );
};
