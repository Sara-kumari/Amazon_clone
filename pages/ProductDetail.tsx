
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { MOCK_PRODUCTS } from '../constants';
import { Star, ShoppingCart, Truck, ShieldCheck, RefreshCcw, ArrowLeft, Heart, Share2, Info } from 'lucide-react';
import { useGlobalState } from '../context/StateContext';

export const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { state, dispatch } = useGlobalState();
  const product = MOCK_PRODUCTS.find((p) => p.id === Number(id));

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold">Product not found</h2>
        <Link to="/" className="text-blue-600 hover:underline mt-4 inline-block font-bold">Back to storefront</Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    dispatch({ type: 'ADD_TO_CART', payload: product });
    dispatch({ type: 'ADD_NOTIFICATION', payload: "Added to cart successfully!" });
  };

  const relatedProducts = MOCK_PRODUCTS.filter(p => p.id !== product.id && p.category === product.category).slice(0, 4);

  return (
    <div className="bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <Link to="/" className="flex items-center gap-2 text-sm text-gray-500 hover:text-blue-600 mb-6 w-fit transition-colors">
          <ArrowLeft size={16} /> <span className="font-medium">Back to results</span>
        </Link>

        <div className="flex flex-col lg:flex-row gap-12 mb-16">
          {/* Visual Gallery */}
          <div className="w-full lg:w-1/2 flex flex-col gap-6">
            <div className="aspect-square flex items-center justify-center bg-gray-50 rounded-xl p-8 border border-gray-100 relative group overflow-hidden">
               <img src={product.image} alt={product.title} className="max-h-full max-w-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-500" />
               <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="p-2 bg-white rounded-full shadow-md hover:text-red-500"><Heart size={20} /></button>
                  <button className="p-2 bg-white rounded-full shadow-md hover:text-blue-500"><Share2 size={20} /></button>
               </div>
            </div>
            <div className="grid grid-cols-4 gap-4">
               {[1,2,3,4].map(i => (
                 <div key={i} className={`aspect-square border-2 rounded-lg p-2 cursor-pointer transition-all ${i === 1 ? 'border-amazon-yellow' : 'hover:border-gray-300'}`}>
                    <img src={product.image} className="w-full h-full object-contain grayscale opacity-60 hover:grayscale-0 hover:opacity-100" />
                 </div>
               ))}
            </div>
          </div>

          {/* Product Deep Info */}
          <div className="flex-grow space-y-6">
            <div className="space-y-2">
               <p className="text-sm font-bold text-blue-600 uppercase tracking-widest">{product.category}</p>
               <h1 className="text-3xl font-black text-gray-900 leading-tight">{product.title}</h1>
            </div>
            
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-1 text-amazon-yellow">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={18} fill={i < Math.round(product.rating.rate) ? 'currentColor' : 'none'} />
                ))}
                <span className="ml-2 text-lg font-black text-gray-800">{product.rating.rate}</span>
              </div>
              <span className="text-sm text-blue-600 font-bold hover:underline cursor-pointer">{product.rating.count} Customer Reviews</span>
            </div>

            <hr className="border-gray-100" />

            <div className="space-y-4">
               <div className="flex items-baseline gap-1">
                 <span className="text-sm font-bold text-red-600">-15%</span>
                 <span className="text-3xl font-black text-gray-900">${product.price}</span>
               </div>
               <p className="text-sm font-medium text-gray-500">Typical price: <span className="line-through">${(product.price * 1.15).toFixed(2)}</span></p>
               <div className="flex items-center gap-2 text-xs font-bold bg-gray-50 p-2 rounded w-fit">
                  <Info size={14} className="text-gray-400" />
                  Available at a lower price from other sellers that may not offer free Prime shipping.
               </div>
            </div>

            <div className="space-y-4 pt-4">
              <h3 className="font-black text-xl border-b pb-2">Product Description</h3>
              <p className="text-gray-600 leading-relaxed text-lg">{product.description}</p>
              <ul className="space-y-2 text-sm text-gray-600 list-disc pl-5 font-medium">
                 <li>High-quality durable materials</li>
                 <li>Ergonomic design for maximum comfort</li>
                 <li>Global warranty included with every purchase</li>
                 <li>Easy 30-day return policy</li>
              </ul>
            </div>

            <div className="flex flex-wrap gap-4 pt-8">
              <div className="flex flex-col items-center p-4 border rounded-xl text-center bg-gray-50 min-w-[120px]">
                <Truck className="text-blue-600 mb-2" size={24} />
                <span className="text-xs font-bold">Fast & Free Shipping</span>
              </div>
              <div className="flex flex-col items-center p-4 border rounded-xl text-center bg-gray-50 min-w-[120px]">
                <RefreshCcw className="text-blue-600 mb-2" size={24} />
                <span className="text-xs font-bold">Hassle-free Returns</span>
              </div>
              <div className="flex flex-col items-center p-4 border rounded-xl text-center bg-gray-50 min-w-[120px]">
                <ShieldCheck className="text-blue-600 mb-2" size={24} />
                <span className="text-xs font-bold">Verified Guarantee</span>
              </div>
            </div>
          </div>

          {/* Checkout Widget */}
          <div className="w-full lg:w-72 shrink-0">
            <div className="p-6 border-2 rounded-2xl space-y-6 sticky top-24 shadow-sm bg-white border-gray-100">
              <div className="space-y-1">
                 <div className="text-3xl font-black text-gray-900">${product.price}</div>
                 <p className="text-sm text-gray-500">FREE Delivery <b>Tomorrow</b></p>
              </div>
              
              <div className="text-sm text-green-700 font-black flex items-center gap-2">
                 <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                 In Stock
              </div>
              
              <div className="space-y-3">
                <button
                  onClick={handleAddToCart}
                  className="w-full amazon-yellow amazon-yellow-hover py-3 rounded-full font-black text-sm shadow hover:shadow-lg transition-all active:scale-95 flex items-center justify-center gap-2"
                >
                  <ShoppingCart size={18} /> Add to Cart
                </button>
                <Link
                  to="/checkout"
                  className="w-full bg-[#ffa41c] hover:bg-[#ff8f00] py-3 rounded-full font-black text-sm shadow hover:shadow-lg block text-center transition-all active:scale-95"
                >
                  Buy Now
                </Link>
              </div>

              <div className="pt-4 space-y-2 border-t text-[11px]">
                 <div className="flex justify-between">
                    <span className="text-gray-500">Ships from</span>
                    <span className="font-bold">Amazon Clone</span>
                 </div>
                 <div className="flex justify-between">
                    <span className="text-gray-500">Sold by</span>
                    <span className="font-bold">Authentic Brand Store</span>
                 </div>
                 <div className="flex justify-between">
                    <span className="text-gray-500">Returns</span>
                    <span className="font-bold text-blue-600">Free within 30 days</span>
                 </div>
              </div>
            </div>
          </div>
        </div>

        {/* Upsell: Frequently Bought Together */}
        <div className="border-t pt-12 mt-12 mb-20">
           <h3 className="text-2xl font-black mb-8">Frequently bought together</h3>
           <div className="flex flex-col md:flex-row items-center gap-8 bg-gray-50 p-8 rounded-2xl border border-dashed border-gray-200">
              <div className="flex items-center gap-4">
                 <img src={product.image} className="w-24 h-24 object-contain p-2 bg-white rounded border" />
                 <span className="text-2xl font-bold text-gray-400">+</span>
                 {relatedProducts.slice(0, 2).map(rp => (
                    <React.Fragment key={rp.id}>
                       <img src={rp.image} className="w-24 h-24 object-contain p-2 bg-white rounded border" />
                       {rp.id === relatedProducts[0].id && <span className="text-2xl font-bold text-gray-400">+</span>}
                    </React.Fragment>
                 ))}
              </div>
              <div className="flex-grow text-center md:text-left">
                 <p className="text-lg font-bold">Total price for 3 items: <span className="text-red-700 font-black text-2xl">${(product.price + (relatedProducts[0]?.price || 0) + (relatedProducts[1]?.price || 0)).toFixed(2)}</span></p>
                 <button className="amazon-yellow amazon-yellow-hover px-6 py-2 rounded-full font-bold text-sm mt-4 shadow-sm hover:shadow-md transition-all">Add all three to Cart</button>
              </div>
           </div>
        </div>

        {/* Category Carousel (Simulated) */}
        <div className="mt-12">
           <h3 className="text-2xl font-black mb-8">Related products for this item</h3>
           <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {relatedProducts.map(rp => (
                 <Link key={rp.id} to={`/product/${rp.id}`} className="bg-white p-4 border rounded-xl hover:shadow-xl transition-all group">
                    <div className="aspect-square flex items-center justify-center mb-4 p-2">
                       <img src={rp.image} className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform" />
                    </div>
                    <p className="text-xs font-bold text-blue-600 hover:underline line-clamp-2">{rp.title}</p>
                    <div className="flex items-center gap-1 mt-1">
                       <div className="flex text-yellow-400">
                          {Array.from({length: 5}).map((_, i) => <Star key={i} size={10} fill={i < Math.round(rp.rating.rate) ? 'currentColor' : 'none'} />)}
                       </div>
                       <span className="text-[10px] text-gray-400">({rp.rating.count})</span>
                    </div>
                    <p className="text-lg font-black mt-2 text-gray-900">${rp.price}</p>
                 </Link>
              ))}
           </div>
        </div>
      </div>
    </div>
  );
};
