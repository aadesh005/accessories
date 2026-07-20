import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../types';
import { useCart } from '../context/CartContext';
import { Star, ShoppingCart, Eye } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();

  const formatPrice = (price: number) => {
    return `Rs. ${price.toLocaleString()}`;
  };

  const getBadgeClass = (badge?: string) => {
    switch (badge) {
      case 'New':
        return 'bg-blue-600 text-white';
      case 'Best Seller':
        return 'bg-slate-900 text-white';
      case 'Sale':
        return 'bg-rose-500 text-white';
      case 'Featured':
        return 'bg-blue-500 text-white';
      default:
        return 'hidden';
    }
  };

  return (
    <div className="group bg-white rounded-2xl border border-gray-100 shadow-xs hover:shadow-xl hover:border-slate-200 transition-all duration-300 flex flex-col overflow-hidden h-full">
      {/* Product Image Area */}
      <div className="relative aspect-square overflow-hidden bg-slate-50 border-b border-gray-50 flex items-center justify-center">
        {product.badge && (
          <span className={`absolute top-3 left-3 z-10 px-2.5 py-1 text-[10px] font-extrabold font-mono tracking-wider uppercase rounded-md shadow-sm ${getBadgeClass(product.badge)}`}>
            {product.badge}
          </span>
        )}
        
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />

        {/* Hover overlay quick buttons */}
        <div className="absolute inset-0 bg-slate-950/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
          <Link
            to={`/product/${product.slug}`}
            className="p-3 bg-white hover:bg-blue-600 hover:text-white text-slate-800 rounded-full shadow-lg transition-all transform translate-y-4 group-hover:translate-y-0 duration-300"
            aria-label="View product details"
          >
            <Eye size={18} />
          </Link>
          <button
            onClick={() => addToCart(product, 1)}
            disabled={product.stock === 0}
            className="p-3 bg-white hover:bg-slate-900 hover:text-white text-slate-800 rounded-full shadow-lg transition-all transform translate-y-4 group-hover:translate-y-0 duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label="Quick add to cart"
          >
            <ShoppingCart size={18} />
          </button>
        </div>
      </div>

      {/* Product Details Area */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div className="mb-2">
          {/* Category Badge & Rating */}
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest font-mono">
              {product.category.replace('-', ' ')}
            </span>
            <div className="flex items-center gap-1 text-amber-500 text-xs">
              <Star size={12} className="fill-current" />
              <span className="font-bold text-slate-700">{product.rating}</span>
            </div>
          </div>

          {/* Title */}
          <Link
            to={`/product/${product.slug}`}
            className="font-sans font-bold text-sm text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-2 h-10 leading-snug"
          >
            {product.name}
          </Link>

          {/* Short Description */}
          <p className="text-[11px] text-gray-500 line-clamp-2 mt-1 leading-normal">
            {product.shortDescription}
          </p>
        </div>

        {/* Price & Add to Cart */}
        <div className="pt-3 border-t border-gray-50 flex items-center justify-between gap-2">
          <div className="flex flex-col">
            {product.originalPrice && (
              <span className="text-[10px] text-gray-400 line-through leading-none font-medium mb-0.5">
                {formatPrice(product.originalPrice)}
              </span>
            )}
            <span className="text-sm font-extrabold text-slate-950 font-mono">
              {formatPrice(product.price)}
            </span>
          </div>

          {product.stock === 0 ? (
            <span className="text-[10px] font-bold text-rose-500 font-mono bg-rose-50 border border-rose-100 px-2 py-1 rounded">
              Out of stock
            </span>
          ) : (
            <button
              onClick={() => addToCart(product, 1)}
              className="px-3 py-1.5 bg-slate-50 group-hover:bg-blue-600 group-hover:text-white text-slate-900 text-xs font-bold rounded-lg transition-colors border border-gray-100 group-hover:border-transparent flex items-center gap-1"
            >
              Add
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
