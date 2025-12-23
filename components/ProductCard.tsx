
import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../types';
import { Star, ShoppingCart, Loader2 } from 'lucide-react';
import { useGlobalState } from '../context/StateContext';
import { mockApi } from '../services/api';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { state, dispatch } = useGlobalState();
  const [isAdding, setIsAdding] = React.useState(false);

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault();
    setIsAdding(true);
    dispatch({ type: 'SET_SYNCING', payload: true });
    
    try {
      const updatedCart = await mockApi.addToCart(product);
      dispatch({ type: 'SET_CART', payload: updatedCart });
      dispatch({ type: 'ADD_NOTIFICATION', payload: `${product.title.slice(0, 20)}... added to cart.` });
      
      // Auto-remove notification after delay
      setTimeout(() => {
        // Since we don't have the ID here easily, we rely on the reducer or a custom hook usually
      }, 3000);
    } catch (err) {
      console.error("Backend Error:", err);
    } finally {
      setIsAdding(false);
      dispatch({ type: 'SET_SYNCING', payload: false });
    }
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow flex flex-col h-full group">
      <Link to={`/product/${product.id}`} className="flex-grow">
        <div className="h-48 flex items-center justify-center mb-4 p-2">
          <img
            src={product.image}
            alt={product.title}
            className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform"
          />
        </div>
        <h3 className="text-sm font-medium line-clamp-2 mb-1 group-hover:text-blue-600">
          {product.title}
        </h3>
        <div className="flex items-center gap-1 mb-2">
          <div className="flex text-yellow-400">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                size={14}
                fill={i < Math.round(product.rating.rate) ? 'currentColor' : 'none'}
              />
            ))}
          </div>
          <span className="text-xs text-blue-500">{product.rating.count}</span>
        </div>
        <div className="mt-auto">
          <span className="text-lg font-bold">
            <sup className="text-xs top-[-0.4em]">$</sup>
            {Math.floor(product.price)}
            <sup className="text-xs top-[-0.4em]">{(product.price % 1).toFixed(2).split('.')[1]}</sup>
          </span>
        </div>
      </Link>
      <button
        onClick={handleAddToCart}
        disabled={isAdding}
        className="mt-4 w-full amazon-yellow amazon-yellow-hover text-sm font-medium py-2 rounded-lg flex items-center justify-center gap-2 disabled:opacity-75"
      >
        {isAdding ? <Loader2 size={16} className="animate-spin" /> : <ShoppingCart size={16} />}
        {isAdding ? 'Syncing...' : 'Add to Cart'}
      </button>
    </div>
  );
};
