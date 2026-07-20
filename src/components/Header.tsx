import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { CATEGORIES } from '../data/products';
import { 
  Search, 
  ShoppingBag, 
  Menu, 
  X, 
  ChevronDown, 
  Phone, 
  MapPin, 
  Heart, 
  Trash2,
  Cpu
} from 'lucide-react';

export const Header: React.FC = () => {
  const { cart, getCartCount, getCartTotal, removeFromCart } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCartPreviewOpen, setIsCartPreviewOpen] = useState(false);
  const [isCategoriesDropdownOpen, setIsCategoriesDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
    }
  };

  const formatPrice = (price: number) => {
    return `Rs. ${price.toLocaleString()}`;
  };

  return (
    <header className="w-full relative z-40 bg-white shadow-sm border-b border-gray-100">
      {/* Top bar announcement */}
      <div className="bg-slate-900 text-white text-xs py-2 px-4 flex flex-col md:flex-row justify-between items-center gap-1">
        <div className="flex items-center gap-4 text-gray-300">
          <span className="flex items-center gap-1">
            <Phone size={12} />
            <span className="hover:text-white transition-colors">021-111-353-287</span>
          </span>
          <span className="hidden sm:flex items-center gap-1">
            <MapPin size={12} />
            <span className="hover:text-white transition-colors">Karachi, Pakistan</span>
          </span>
        </div>
        <div className="font-medium text-center tracking-wide text-blue-400">
          🔥 USE PROMO CODE <span className="underline font-bold text-white bg-slate-800 px-1.5 py-0.5 rounded">WELCOME10</span> FOR 10% DISCOUNT ON FIRST ORDER!
        </div>
        <div className="hidden md:flex gap-4 text-gray-300">
          <Link to="/about" className="hover:text-white transition-colors">About Us</Link>
          <Link to="/faq" className="hover:text-white transition-colors">FAQs</Link>
          <Link to="/contact" className="hover:text-white transition-colors">Contact</Link>
        </div>
      </div>

      {/* Main navigation container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group shrink-0">
          <div className="text-2xl font-bold tracking-tight text-blue-600 font-display">
            VOLT<span className="text-slate-950 underline decoration-blue-600 underline-offset-4">TECH</span>
          </div>
        </Link>

        {/* Search Bar */}
        <form onSubmit={handleSearchSubmit} className="hidden md:flex flex-1 max-w-lg relative">
          <input
            type="text"
            placeholder="Search gadgets..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-full px-5 py-2.5 pl-12 text-sm text-slate-800 focus:outline-none focus:border-blue-600 focus:bg-white transition-all shadow-inner"
          />
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <button type="submit" className="hidden">Search</button>
        </form>

        {/* Utility Menu */}
        <div className="flex items-center gap-4">
          <Link to="/shop" className="hidden lg:flex text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">
            Explore All
          </Link>

          {/* Cart Widget */}
          <div className="relative">
            <button
              onClick={() => setIsCartPreviewOpen(!isCartPreviewOpen)}
              className="p-2.5 rounded-full hover:bg-slate-100 text-slate-800 relative transition-colors focus:outline-none"
              aria-label="Toggle cart preview"
            >
              <ShoppingBag size={22} />
              {getCartCount() > 0 && (
                <span className="absolute -top-1 -right-1 bg-blue-600 text-white font-extrabold text-[10px] w-5 h-5 rounded-full flex items-center justify-center border-2 border-white shadow-sm animate-bounce">
                  {getCartCount()}
                </span>
              )}
            </button>

            {/* Cart Preview Card (Dropdown) */}
            {isCartPreviewOpen && (
              <div className="absolute right-0 mt-3 w-80 sm:w-96 bg-white border border-gray-100 rounded-2xl shadow-2xl p-4 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                <div className="flex items-center justify-between border-b border-gray-100 pb-3 mb-3">
                  <h3 className="font-bold text-slate-900 flex items-center gap-2">
                    <ShoppingBag size={18} className="text-blue-600" />
                    Your Cart ({getCartCount()})
                  </h3>
                  <button
                    onClick={() => setIsCartPreviewOpen(false)}
                    className="p-1 rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-600"
                  >
                    <X size={16} />
                  </button>
                </div>

                {cart.length === 0 ? (
                  <div className="py-8 text-center">
                    <p className="text-sm text-gray-400 font-medium mb-3">Your cart is empty.</p>
                    <Link
                      to="/shop"
                      onClick={() => setIsCartPreviewOpen(false)}
                      className="inline-block bg-slate-900 text-white text-xs font-bold px-4 py-2 rounded-lg hover:bg-blue-600 hover:text-white transition-colors"
                    >
                      Browse Products
                    </Link>
                  </div>
                ) : (
                  <>
                    <div className="max-h-64 overflow-y-auto divide-y divide-gray-50 pr-1">
                      {cart.map((item) => (
                        <div key={`${item.product.id}-${item.selectedColor}`} className="py-3 flex gap-3 group">
                          <img
                            src={item.product.image}
                            alt={item.product.name}
                            className="w-12 h-12 rounded-lg object-cover bg-slate-50 border border-gray-100 flex-shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <Link
                              to={`/product/${item.product.slug}`}
                              onClick={() => setIsCartPreviewOpen(false)}
                              className="text-xs font-semibold text-slate-900 hover:text-blue-600 block truncate"
                            >
                              {item.product.name}
                            </Link>
                            <span className="text-[10px] text-gray-400 font-mono block">Color: {item.selectedColor}</span>
                            <span className="text-xs text-gray-500 font-medium">{item.quantity} × {formatPrice(item.product.price)}</span>
                          </div>
                          <button
                            onClick={() => removeFromCart(item.product.id, item.selectedColor)}
                            className="text-gray-300 hover:text-rose-500 p-1 self-center transition-colors"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      ))}
                    </div>

                    <div className="border-t border-gray-100 pt-3 mt-3">
                      <div className="flex justify-between items-center mb-4">
                        <span className="text-xs font-semibold text-gray-500">Cart Subtotal</span>
                        <span className="text-base font-bold text-slate-950">{formatPrice(getCartTotal())}</span>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <Link
                          to="/cart"
                          onClick={() => setIsCartPreviewOpen(false)}
                          className="w-full text-center py-2 px-4 border border-slate-900 text-slate-900 text-xs font-bold rounded-xl hover:bg-slate-50 transition-colors"
                        >
                          View Cart
                        </Link>
                        <Link
                          to="/checkout"
                          onClick={() => setIsCartPreviewOpen(false)}
                          className="w-full text-center py-2 px-4 bg-blue-600 text-white text-xs font-bold rounded-xl hover:bg-blue-700 transition-colors"
                        >
                          Checkout
                        </Link>
                      </div>
                    </div>
                  </>
                )}
              </div>
            )}
          </div>

          {/* Mobile menu trigger */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2.5 rounded-full hover:bg-slate-100 text-slate-800 md:hidden relative transition-colors focus:outline-none"
            aria-label="Toggle mobile menu"
          >
            {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Secondary Navbar for desktop */}
      <nav className="hidden md:block bg-slate-50 border-t border-gray-100 py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="flex items-center gap-8">
            {/* Categories dropdown button */}
            <div className="relative">
              <button
                onClick={() => setIsCategoriesDropdownOpen(!isCategoriesDropdownOpen)}
                className="flex items-center gap-2 text-sm font-semibold text-slate-800 hover:text-blue-600 transition-colors focus:outline-none py-1.5"
              >
                Categories
                <ChevronDown size={14} className={`transform transition-transform ${isCategoriesDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {/* Categories dropdown panel */}
              {isCategoriesDropdownOpen && (
                <div className="absolute left-0 mt-2 window-categories w-56 bg-white border border-gray-100 rounded-xl shadow-xl py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                  {CATEGORIES.map((cat) => (
                    <Link
                      key={cat.id}
                      to={`/category/${cat.slug}`}
                      onClick={() => setIsCategoriesDropdownOpen(false)}
                      className="block px-4 py-2 text-xs font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-700 transition-colors"
                    >
                      {cat.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link to="/" className="text-sm font-semibold text-slate-800 hover:text-blue-600 transition-colors">Home</Link>
            <Link to="/shop" className="text-sm font-semibold text-slate-800 hover:text-blue-600 transition-colors">Shop All</Link>
            <Link to="/about" className="text-sm font-semibold text-slate-800 hover:text-blue-600 transition-colors">Our Story</Link>
            <Link to="/contact" className="text-sm font-semibold text-slate-800 hover:text-blue-600 transition-colors">Contact Us</Link>
          </div>

          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 font-mono bg-blue-50 text-blue-800 px-3 py-1.5 rounded-full border border-blue-100">
            <span>🛡️ Original Products Only</span>
          </div>
        </div>
      </nav>

      {/* Mobile drawer menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-40 flex">
          {/* Backdrop */}
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs" onClick={() => setIsMobileMenuOpen(false)}></div>
          
          <div className="relative flex-1 flex flex-col max-w-xs w-full bg-white h-full shadow-2xl p-5 z-50 animate-in slide-in-from-left duration-200">
            <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-4">
              <span className="font-extrabold text-lg text-slate-900 font-display">Navigation</span>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-1 rounded-full hover:bg-slate-100 text-gray-400"
              >
                <X size={20} />
              </button>
            </div>

            {/* Mobile Search Form */}
            <form onSubmit={handleSearchSubmit} className="mb-6 relative">
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-50 border border-gray-200 rounded-lg px-4 py-2 pl-10 text-sm focus:outline-none focus:border-blue-600"
              />
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            </form>

            <nav className="flex flex-col gap-4 font-semibold text-slate-800">
              <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-blue-600 transition-colors py-1">Home</Link>
              <Link to="/shop" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-blue-600 transition-colors py-1">Shop All</Link>
              
              <div className="border-t border-gray-100 my-2 pt-2">
                <span className="text-xs text-gray-400 tracking-wider block mb-2 font-mono uppercase">Categories</span>
                <div className="flex flex-col gap-2.5 pl-3 border-l border-blue-100">
                  {CATEGORIES.map((cat) => (
                    <Link
                      key={cat.id}
                      to={`/category/${cat.slug}`}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="text-sm text-slate-600 hover:text-blue-600 font-medium transition-colors"
                    >
                      {cat.name}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="border-t border-gray-100 my-2 pt-2 flex flex-col gap-3 font-medium text-slate-600">
                <Link to="/about" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-blue-600 text-sm">About Us</Link>
                <Link to="/contact" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-blue-600 text-sm">Contact Us</Link>
                <Link to="/faq" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-blue-600 text-sm">FAQs</Link>
                <Link to="/privacy-policy" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-blue-600 text-sm">Privacy Policy</Link>
                <Link to="/terms-conditions" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-blue-600 text-sm">Terms & Conditions</Link>
              </div>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
};
