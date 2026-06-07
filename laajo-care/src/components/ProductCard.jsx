import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { StoreContext } from '../context/StoreContext';
import ReviewStars from './ReviewStars';
import { ShoppingCart, Eye, AlertCircle } from 'lucide-react';
import toast from 'react-hot-toast';

export default function ProductCard({ product }) {
  const { addToCart } = useContext(StoreContext);
  const navigate = useNavigate();

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
    toast.success(`${product.name} added to cart!`);
  };

  const handleBuyNow = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
    navigate('/checkout');
  };

  const isLowStock = product.stock > 0 && product.stock <= 5;
  const isOutOfStock = product.stock === 0;

  return (
    <div className="group bg-white rounded-3xl border border-slate-200 hover:border-teal-500 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col h-full">
      {/* Product Image Panel */}
      <Link to={`/product/${product.id}`} className="relative block bg-slate-50 pt-[100%] overflow-hidden">
        <img
          src={product.images[0]}
          alt={product.name}
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          <span className="bg-teal-600 text-white font-semibold text-[10px] uppercase tracking-widest px-3 py-1.5 rounded-full shadow-md">
            {product.category}
          </span>
          {isOutOfStock && (
            <span className="bg-rose-600 text-white font-semibold text-[10px] uppercase tracking-widest px-3 py-1.5 rounded-full shadow-md flex items-center gap-1">
              <AlertCircle size={10} /> Out of Stock
            </span>
          )}
          {isLowStock && (
            <span className="bg-amber-500 text-white font-semibold text-[10px] uppercase tracking-widest px-3 py-1.5 rounded-full shadow-md flex items-center gap-1 animate-pulse">
              <AlertCircle size={10} /> Only {product.stock} Left!
            </span>
          )}
        </div>

        {/* Hover quick view overlay */}
        <div className="absolute inset-0 bg-slate-950/20 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all duration-300">
          <span className="bg-white text-slate-800 p-3.5 rounded-full shadow-lg hover:bg-teal-600 hover:text-white transition-all transform scale-75 group-hover:scale-100 duration-300">
            <Eye className="w-5.5 h-5.5" />
          </span>
        </div>
      </Link>

      {/* Info & Content */}
      <div className="p-6 flex-grow flex flex-col">
        <div className="mb-2 flex items-center justify-between">
          <ReviewStars rating={product.rating} />
          <span className="text-[11px] text-slate-400 font-medium">({product.reviewsCount} reviews)</span>
        </div>

        <Link to={`/product/${product.id}`} className="block mb-2">
          <h3 className="font-bold text-lg text-slate-900 group-hover:text-teal-600 transition-colors duration-200 line-clamp-1">
            {product.name}
          </h3>
        </Link>

        <p className="text-slate-500 text-xs line-clamp-2 mb-4 leading-relaxed flex-grow">
          {product.description}
        </p>

        {/* Pricing */}
        <div className="flex items-baseline gap-2 mb-5">
          <span className="text-xl font-extrabold text-teal-950">₹{product.price}</span>
          {product.originalPrice > product.price && (
            <span className="text-sm text-slate-400 line-through">₹{product.originalPrice}</span>
          )}
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-2 mt-auto">
          <button
            onClick={handleAddToCart}
            disabled={isOutOfStock}
            className={`flex items-center justify-center gap-1.5 py-3.5 text-xs font-bold rounded-2xl transition border ${
              isOutOfStock
                ? 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed'
                : 'bg-white hover:bg-teal-50 border-slate-200 hover:border-teal-300 text-slate-700 hover:text-teal-600'
            }`}
          >
            <ShoppingCart className="w-4 h-4" /> Add
          </button>
          
          <button
            onClick={handleBuyNow}
            disabled={isOutOfStock}
            className={`py-3.5 text-xs font-bold rounded-2xl transition shadow-sm ${
              isOutOfStock
                ? 'bg-slate-200 text-slate-400 cursor-not-allowed shadow-none'
                : 'bg-teal-600 hover:bg-teal-700 text-white shadow-teal-600/10 hover:shadow-lg hover:shadow-teal-700/20'
            }`}
          >
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
}
