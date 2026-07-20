import React, { useState, useMemo, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { PRODUCTS } from '../data/products';
import { useCart } from '../context/CartContext';
import { ProductCard } from '../components/ProductCard';
import { 
  ChevronRight, 
  Star, 
  Plus, 
  Minus, 
  ShoppingCart, 
  Check, 
  ShieldCheck, 
  Truck, 
  RotateCcw,
  Layers,
  Sparkles
} from 'lucide-react';

export const ProductDetails: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { addToCart, addToast } = useCart();

  // Find product by slug
  const product = useMemo(() => {
    return PRODUCTS.find((p) => p.slug === slug);
  }, [slug]);

  // Gallery active image state
  const [activeImage, setActiveImage] = useState<string>('');
  
  // Quantity counter state
  const [quantity, setQuantity] = useState<number>(1);

  // Selected Color state
  const [selectedColor, setSelectedColor] = useState<string>('');

  // Tab details state
  const [activeTab, setActiveTab] = useState<'desc' | 'specs' | 'features'>('desc');

  // Reset states when product changes (on navigation from related products)
  useEffect(() => {
    if (product) {
      setActiveImage(product.image);
      setQuantity(1);
      
      // Select first color variant based on category or use default
      const defaultColor = product.category === 'smartphones' 
        ? 'Titanium Gray' 
        : product.category === 'audio' 
        ? 'Carbon Black' 
        : product.category === 'laptops'
        ? 'Space Gray'
        : 'Default Silver';
      setSelectedColor(defaultColor);
    }
  }, [product]);

  // Related products (from same category, excluding active product)
  const relatedProducts = useMemo(() => {
    if (!product) return [];
    return PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);
  }, [product]);

  const formatPrice = (price: number) => {
    return `Rs. ${price.toLocaleString()}`;
  };

  const handleAddToCart = () => {
    if (product) {
      addToCart(product, quantity, selectedColor);
    }
  };

  const handleBuyNow = () => {
    if (product) {
      addToCart(product, quantity, selectedColor);
      navigate('/checkout');
    }
  };

  const handleIncrement = () => {
    if (product && quantity < product.stock) {
      setQuantity((q) => q + 1);
    } else if (product) {
      addToast(`Only ${product.stock} units currently available in stock.`, 'error');
    }
  };

  const handleDecrement = () => {
    if (quantity > 1) {
      setQuantity((q) => q - 1);
    }
  };

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <Layers size={48} className="mx-auto text-gray-300 mb-4 animate-bounce" />
        <h2 className="font-sans font-extrabold text-2xl text-slate-900">Product Not Found</h2>
        <p className="text-xs text-gray-500 mt-2">The electronic product you requested could not be found in our catalogue.</p>
        <Link
          to="/shop"
          className="mt-6 inline-block bg-slate-900 text-white text-xs font-bold px-6 py-3 rounded-xl hover:bg-blue-600 hover:text-white transition-colors"
        >
          Return to Catalog
        </Link>
      </div>
    );
  }

  // Color options based on product category
  const colorsList = product.category === 'smartphones' 
    ? ['Titanium Gray', 'Cosmic Black', 'Polar Silver'] 
    : product.category === 'audio' 
    ? ['Matte Black', 'Liquid Platinum', 'Navy Blue']
    : product.category === 'laptops'
    ? ['Space Gray', 'Luxury Silver']
    : ['Default Color'];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-1.5 text-xs text-gray-500 font-medium mb-8">
        <Link to="/" className="hover:text-blue-600 transition-colors">Home</Link>
        <ChevronRight size={12} />
        <Link to="/shop" className="hover:text-blue-600 transition-colors">Catalog</Link>
        <ChevronRight size={12} />
        <Link to={`/category/${product.category}`} className="hover:text-blue-600 transition-colors capitalize">
          {product.category.replace('-', ' ')}
        </Link>
        <ChevronRight size={12} />
        <span className="text-slate-900 font-bold truncate max-w-[200px]">{product.name}</span>
      </nav>

      {/* Main product showcase columns */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-16">
        {/* Left Column - Image Gallery */}
        <div className="lg:col-span-6 flex flex-col gap-4">
          <div className="aspect-square bg-slate-50 border border-gray-100 rounded-3xl overflow-hidden shadow-xs relative flex items-center justify-center">
            {product.badge && (
              <span className="absolute top-4 left-4 bg-slate-900 text-white text-[10px] font-extrabold font-mono px-3 py-1 rounded-md tracking-wider uppercase">
                {product.badge}
              </span>
            )}
            <img
              src={activeImage || product.image}
              alt={product.name}
              className="w-full h-full object-cover transition-all duration-500"
            />
          </div>

          {/* Thumbnail Gallery */}
          {product.images && product.images.length > 0 && (
            <div className="grid grid-cols-4 gap-3">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(img)}
                  className={`aspect-square rounded-xl overflow-hidden border bg-slate-50 relative focus:outline-none transition-all ${
                    activeImage === img ? 'border-blue-500 ring-2 ring-blue-500/25 shadow-md scale-95' : 'border-gray-100 hover:border-blue-600'
                  }`}
                >
                  <img src={img} alt={`${product.name} thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Column - Product Buying Details */}
        <div className="lg:col-span-6 flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            {/* Category badge and Rating */}
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-blue-600 uppercase tracking-widest font-mono">
                {product.category.replace('-', ' ')} Department
              </span>
              <div className="flex items-center gap-1.5 text-blue-600 text-sm font-bold bg-blue-50 border border-blue-100 px-2.5 py-1 rounded-full">
                <Star size={14} className="fill-current text-blue-600" />
                <span className="text-slate-800">{product.rating}</span>
                <span className="text-xs text-gray-400 font-medium">({product.reviewsCount} reviews)</span>
              </div>
            </div>

            <h1 className="font-sans font-extrabold text-2xl sm:text-3xl text-slate-950 tracking-tight leading-snug">
              {product.name}
            </h1>
          </div>

          {/* Pricing area */}
          <div className="bg-slate-50 border border-gray-100 p-5 rounded-2xl flex items-center justify-between gap-4">
            <div className="flex flex-col">
              <span className="text-xs text-gray-400 font-semibold mb-1">Price (Inclusive of all custom taxes)</span>
              <div className="flex items-baseline gap-3">
                <span className="text-2xl sm:text-3xl font-extrabold text-slate-950 font-mono">
                  {formatPrice(product.price)}
                </span>
                {product.originalPrice && (
                  <span className="text-sm text-gray-400 line-through font-medium font-mono">
                    {formatPrice(product.originalPrice)}
                  </span>
                )}
              </div>
            </div>
            
            {product.originalPrice && (
              <span className="bg-emerald-100 text-emerald-800 text-[10px] font-extrabold font-mono px-2.5 py-1.5 rounded-lg border border-emerald-200">
                SAVE {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% NOW
              </span>
            )}
          </div>

          {/* Short description */}
          <p className="text-xs text-slate-600 leading-relaxed">
            {product.shortDescription}
          </p>

          {/* Color variations selection */}
          <div>
            <span className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2.5">Available Colorways:</span>
            <div className="flex flex-wrap gap-2">
              {colorsList.map((col) => (
                <button
                  key={col}
                  onClick={() => setSelectedColor(col)}
                  className={`text-xs font-bold px-4 py-2 border rounded-xl transition-all focus:outline-none ${
                    selectedColor === col
                      ? 'bg-slate-900 border-slate-900 text-white shadow-md'
                      : 'bg-white border-gray-200 text-slate-700 hover:border-blue-600'
                  }`}
                >
                  {col}
                </button>
              ))}
            </div>
          </div>

          {/* Buying control triggers */}
          <div className="flex flex-col sm:flex-row gap-4 items-center border-t border-b border-gray-100 py-6 my-2">
            {/* Quantity Selector */}
            <div className="flex flex-col gap-1.5 w-full sm:w-auto">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block sm:hidden">Quantity:</span>
              <div className="flex items-center border border-gray-200 bg-slate-50 rounded-xl p-1 w-full sm:w-32 justify-between">
                <button
                  onClick={handleDecrement}
                  className="p-2 hover:bg-white rounded-lg text-slate-700 hover:text-slate-900 transition-colors focus:outline-none"
                  aria-label="Decrease quantity"
                >
                  <Minus size={14} />
                </button>
                <span className="font-bold text-slate-900 text-sm font-mono px-3">{quantity}</span>
                <button
                  onClick={handleIncrement}
                  className="p-2 hover:bg-white rounded-lg text-slate-700 hover:text-slate-900 transition-colors focus:outline-none"
                  aria-label="Increase quantity"
                >
                  <Plus size={14} />
                </button>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="grid grid-cols-2 gap-3 flex-1 w-full">
              <button
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                className="w-full bg-slate-100 hover:bg-slate-200 text-slate-900 font-bold py-3.5 px-4 rounded-xl transition-all flex items-center justify-center gap-2 text-xs border border-gray-200 disabled:opacity-50"
              >
                <ShoppingCart size={16} />
                Add to Cart
              </button>
              <button
                onClick={handleBuyNow}
                disabled={product.stock === 0}
                className="w-full bg-blue-600 hover:bg-blue-500 text-white font-extrabold py-3.5 px-4 rounded-xl transition-all flex items-center justify-center gap-2 text-xs shadow-md shadow-blue-500/10 hover:scale-[1.01] disabled:opacity-50"
              >
                Buy It Now
              </button>
            </div>
          </div>

          {/* Delivery terms */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-semibold text-slate-600 bg-slate-50 border border-gray-50 rounded-xl p-4">
            <div className="flex items-center gap-2">
              <Truck size={16} className="text-blue-600 shrink-0" />
              <span>Nationwide Delivery</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck size={16} className="text-blue-600 shrink-0" />
              <span>1 Year Warranty</span>
            </div>
            <div className="flex items-center gap-2">
              <RotateCcw size={16} className="text-blue-600 shrink-0" />
              <span>Easy Replacement</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs area for deep specs */}
      <section className="mb-16">
        {/* Tab triggers */}
        <div className="flex border-b border-gray-200 gap-4 mb-6">
          <button
            onClick={() => setActiveTab('desc')}
            className={`pb-3 text-xs uppercase tracking-wider font-extrabold transition-all border-b-2 font-mono focus:outline-none ${
              activeTab === 'desc' ? 'border-blue-600 text-slate-900' : 'border-transparent text-gray-400 hover:text-slate-800'
            }`}
          >
            Product Overview
          </button>
          <button
            onClick={() => setActiveTab('specs')}
            className={`pb-3 text-xs uppercase tracking-wider font-extrabold transition-all border-b-2 font-mono focus:outline-none ${
              activeTab === 'specs' ? 'border-blue-600 text-slate-900' : 'border-transparent text-gray-400 hover:text-slate-800'
            }`}
          >
            Technical Specifications
          </button>
          <button
            onClick={() => setActiveTab('features')}
            className={`pb-3 text-xs uppercase tracking-wider font-extrabold transition-all border-b-2 font-mono focus:outline-none ${
              activeTab === 'features' ? 'border-blue-600 text-slate-900' : 'border-transparent text-gray-400 hover:text-slate-800'
            }`}
          >
            Core Features
          </button>
        </div>

        {/* Tab contents */}
        <div className="bg-white border border-gray-100 rounded-2xl p-6 sm:p-8 shadow-xs leading-relaxed text-slate-700 text-xs">
          {activeTab === 'desc' && (
            <div className="max-w-4xl flex flex-col gap-4">
              <p className="text-xs leading-relaxed font-medium">{product.description}</p>
              <div className="flex items-center gap-1.5 text-blue-600 bg-blue-50 border border-blue-100 px-3 py-2 rounded-lg w-fit mt-2">
                <Sparkles size={14} />
                <span className="font-bold">Original multi-brand product. Sealed in original package box.</span>
              </div>
            </div>
          )}

          {activeTab === 'specs' && (
            <div className="max-w-2xl overflow-hidden border border-gray-100 rounded-xl divide-y divide-gray-100">
              {Object.entries(product.specs).map(([key, value]) => (
                <div key={key} className="grid grid-cols-1 sm:grid-cols-12 py-3 px-4 hover:bg-slate-50 transition-colors">
                  <div className="sm:col-span-4 font-bold text-slate-800 uppercase tracking-wide text-[10px] font-mono">
                    {key}
                  </div>
                  <div className="sm:col-span-8 text-slate-600 font-medium font-mono text-[11px]">
                    {value}
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'features' && (
            <ul className="flex flex-col gap-3 max-w-4xl">
              {product.features.map((feat, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="p-1 bg-blue-100 text-blue-800 rounded-md shrink-0 mt-0.5">
                    <Check size={10} className="stroke-[3]" />
                  </span>
                  <span className="font-bold text-slate-800 text-[11px]">{feat}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {/* Related Products Section */}
      {relatedProducts.length > 0 && (
        <section className="border-t border-gray-100 pt-12">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-10">
            <div>
              <span className="text-[10px] font-extrabold text-blue-600 font-mono tracking-widest uppercase block mb-1">DEPARTMENT SIMILARITIES</span>
              <h2 className="font-sans font-extrabold text-2xl text-slate-950 tracking-tight">Related Masterpieces</h2>
            </div>
            <Link to={`/category/${product.category}`} className="text-xs font-bold text-slate-900 hover:text-blue-600 transition-colors flex items-center gap-1 group">
              Browse More in Category
              <ChevronRight size={14} className="transform group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
