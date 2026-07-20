import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { 
  ChevronRight, 
  Trash2, 
  Plus, 
  Minus, 
  ShoppingBag, 
  ArrowRight,
  Sparkles,
  Ticket,
  ChevronLeft
} from 'lucide-react';

export const Cart: React.FC = () => {
  const { 
    cart, 
    updateQuantity, 
    removeFromCart, 
    getCartTotal, 
    getCartCount,
    coupon, 
    discount, 
    applyCouponCode, 
    removeCouponCode 
  } = useCart();

  const [couponInput, setCouponInput] = useState('');

  const formatPrice = (price: number) => {
    return `Rs. ${price.toLocaleString()}`;
  };

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (couponInput.trim()) {
      applyCouponCode(couponInput);
      setCouponInput('');
    }
  };

  const subtotal = getCartTotal();
  const discountAmount = subtotal * discount;
  
  // Shipping calculation (Free if subtotal is > Rs. 50,000, else flat Rs. 1,500)
  const shippingFee = subtotal === 0 || subtotal > 50000 ? 0 : 1500;
  const grandTotal = subtotal - discountAmount + shippingFee;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-1.5 text-xs text-gray-500 font-medium mb-8">
        <Link to="/" className="hover:text-blue-600 transition-colors">Home</Link>
        <ChevronRight size={12} />
        <span className="text-slate-900 font-bold">Shopping Bag</span>
      </nav>

      <h1 className="font-sans font-extrabold text-2xl sm:text-3xl text-slate-950 tracking-tight mb-8">
        Your Shopping Cart
        {getCartCount() > 0 && (
          <span className="text-xs font-mono font-bold bg-blue-50 text-blue-800 border border-blue-100 px-3 py-1 rounded-full ml-3 inline-block">
            {getCartCount()} items
          </span>
        )}
      </h1>

      {cart.length === 0 ? (
        <div className="bg-white border border-gray-100 rounded-3xl p-16 text-center shadow-xs">
          <ShoppingBag size={56} className="mx-auto text-gray-300 mb-4 animate-pulse" />
          <h2 className="font-extrabold text-lg text-slate-900">Your cart is empty</h2>
          <p className="text-xs text-gray-500 max-w-sm mx-auto mt-2 leading-relaxed">
            Looks like you haven't added any premium electronics to your basket yet. Explore our departments to start shopping!
          </p>
          <Link
            to="/shop"
            className="mt-6 inline-flex bg-slate-900 text-white text-xs font-bold px-7 py-3 rounded-xl hover:bg-blue-600 hover:text-white transition-colors"
          >
            Start Exploring Products
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Cart items table list */}
          <div className="lg:col-span-8 flex flex-col gap-4">
            {/* Table Header for desktop */}
            <div className="hidden sm:grid grid-cols-12 border-b border-gray-100 pb-4 text-xs font-bold text-gray-400 font-mono uppercase tracking-wider">
              <span className="col-span-6">Product details</span>
              <span className="col-span-2 text-center">Unit Price</span>
              <span className="col-span-2 text-center">Quantity</span>
              <span className="col-span-2 text-right">Total PKR</span>
            </div>

            {/* Cart Items List */}
            <div className="divide-y divide-gray-100 bg-white border border-gray-100 rounded-2xl p-4 sm:p-6 shadow-xs">
              {cart.map((item) => (
                <div key={`${item.product.id}-${item.selectedColor}`} className="py-4 sm:py-6 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center group">
                  {/* Photo & Specs Info */}
                  <div className="col-span-1 sm:col-span-6 flex gap-4">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-16 h-16 rounded-xl object-cover bg-slate-50 border border-gray-100 flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <Link
                        to={`/product/${item.product.slug}`}
                        className="text-xs sm:text-sm font-bold text-slate-900 hover:text-blue-600 transition-colors line-clamp-1"
                      >
                        {item.product.name}
                      </Link>
                      <span className="text-[10px] text-gray-400 font-mono tracking-wide block mt-0.5">Color: {item.selectedColor}</span>
                      <span className="text-[10px] text-blue-600 font-bold font-mono uppercase block mt-1">
                        Category: {item.product.category.replace('-', ' ')}
                      </span>
                    </div>
                  </div>

                  {/* Unit price */}
                  <div className="col-span-1 sm:col-span-2 sm:text-center flex justify-between sm:block">
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider sm:hidden">Price:</span>
                    <span className="text-xs font-bold text-slate-900 font-mono">
                      {formatPrice(item.product.price)}
                    </span>
                  </div>

                  {/* Quantity controls */}
                  <div className="col-span-1 sm:col-span-2 flex justify-between sm:block items-center">
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider sm:hidden">Qty:</span>
                    <div className="flex items-center border border-gray-200 bg-slate-50 rounded-lg p-0.5 max-w-[100px] sm:mx-auto">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1, item.selectedColor)}
                        className="p-1 hover:bg-white rounded text-slate-700 transition-colors"
                        aria-label="Reduce"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="font-bold text-slate-900 text-xs font-mono px-2 flex-1 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1, item.selectedColor)}
                        className="p-1 hover:bg-white rounded text-slate-700 transition-colors"
                        aria-label="Add"
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                  </div>

                  {/* Row Total & Remove Button */}
                  <div className="col-span-1 sm:col-span-2 sm:text-right flex sm:justify-end items-center justify-between gap-4">
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider sm:hidden">Total:</span>
                    <div className="flex items-center gap-3">
                      <span className="text-xs sm:text-sm font-extrabold text-slate-950 font-mono">
                        {formatPrice(item.product.price * item.quantity)}
                      </span>
                      <button
                        onClick={() => removeFromCart(item.product.id, item.selectedColor)}
                        className="p-1.5 rounded-lg hover:bg-rose-50 text-gray-300 hover:text-rose-600 transition-colors"
                        aria-label="Remove item"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Back to shopping link */}
            <Link
              to="/shop"
              className="flex items-center gap-1.5 text-xs font-bold text-slate-700 hover:text-blue-600 transition-colors w-fit mt-2 focus:outline-none"
            >
              <ChevronLeft size={16} />
              Continue Shopping
            </Link>
          </div>

          {/* Right Column: Checkout Summary and Coupon codes */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            {/* Promo code area */}
            <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-xs">
              <h3 className="font-bold text-slate-900 text-xs uppercase tracking-wide mb-3 flex items-center gap-1.5">
                <Ticket size={14} className="text-blue-600" />
                Have a coupon?
              </h3>
              
              {!coupon ? (
                <form onSubmit={handleApplyCoupon} className="flex relative">
                  <input
                    type="text"
                    placeholder="Enter Coupon (e.g. WELCOME10)"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    className="w-full bg-slate-50 border border-gray-200 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-blue-600 font-mono uppercase font-bold tracking-wider"
                  />
                  <button
                    type="submit"
                    className="absolute right-2 top-1/2 -translate-y-1/2 bg-slate-900 text-white text-[10px] font-bold px-3 py-1.5 rounded-lg hover:bg-blue-600 hover:text-white transition-colors"
                  >
                    Apply
                  </button>
                </form>
              ) : (
                <div className="flex items-center justify-between bg-blue-50 border border-blue-100 rounded-xl p-3 text-xs">
                  <div className="flex flex-col">
                    <span className="font-bold text-blue-800 font-mono uppercase">{coupon}</span>
                    <span className="text-[10px] text-blue-600 font-medium">Applied ({discount * 100}% Discount)</span>
                  </div>
                  <button
                    onClick={removeCouponCode}
                    className="text-blue-700 hover:text-rose-600 text-xs font-bold hover:underline"
                  >
                    Remove
                  </button>
                </div>
              )}
              
              <div className="mt-4 p-3 bg-slate-50 border border-gray-50 rounded-xl flex flex-col gap-1.5 text-[11px] text-slate-500 leading-normal">
                <span className="font-bold text-slate-700">Available Coupons:</span>
                <span>🎟️ <b className="font-mono text-slate-800">WELCOME10</b> — Save 10% on your total order</span>
                <span>🎟️ <b className="font-mono text-slate-800">ELECTRO20</b> — Save 20% on your total order</span>
                <span>🎟️ <b className="font-mono text-slate-800">FREESHIP</b> — Save 5% and get premium shipping</span>
              </div>
            </div>

            {/* Subtotal calculations block */}
            <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-md shadow-slate-200/20">
              <h3 className="font-bold text-slate-950 text-xs uppercase tracking-wider mb-5 pb-3 border-b border-gray-50 font-mono">
                Order Summary
              </h3>

              <div className="flex flex-col gap-3.5 pb-4 border-b border-gray-50 text-xs font-medium text-slate-600">
                <div className="flex justify-between">
                  <span>Cart Subtotal</span>
                  <span className="font-bold text-slate-900 font-mono">{formatPrice(subtotal)}</span>
                </div>

                {coupon && (
                  <div className="flex justify-between text-emerald-600 bg-emerald-50/50 p-2.5 rounded-lg border border-emerald-100">
                    <span>Discount Code ({coupon})</span>
                    <span className="font-extrabold font-mono">-{formatPrice(discountAmount)}</span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span>Premium Shipping Fee</span>
                  <span className="font-bold text-slate-900 font-mono">
                    {shippingFee === 0 ? (
                      <span className="text-emerald-600 font-bold">FREE DELIVERY</span>
                    ) : (
                      formatPrice(shippingFee)
                    )}
                  </span>
                </div>

                {shippingFee > 0 && (
                  <p className="text-[10px] text-gray-400 font-medium font-mono bg-slate-50 p-2 rounded leading-normal">
                    💡 Spend <b className="text-slate-700 font-extrabold">Rs. {Math.max(0, 50000 - subtotal).toLocaleString()}</b> more to unlock <b className="text-emerald-600 uppercase">Free Express Shipping</b>!
                  </p>
                )}
              </div>

              {/* Grand Total */}
              <div className="flex justify-between items-baseline pt-4 mb-6">
                <span className="text-xs font-bold text-slate-900 uppercase tracking-wide">Grand Total (PKR)</span>
                <span className="text-xl sm:text-2xl font-extrabold text-slate-950 font-mono">
                  {formatPrice(grandTotal)}
                </span>
              </div>

              {/* Proceed button */}
              <Link
                to="/checkout"
                className="w-full bg-slate-900 hover:bg-blue-600 hover:text-white text-white font-extrabold py-4 rounded-xl transition-all flex items-center justify-center gap-2 text-xs shadow-md"
              >
                Proceed to Checkout
                <ArrowRight size={14} />
              </Link>

              <div className="flex items-center gap-2 justify-center mt-4 text-[10px] font-bold text-gray-400 font-mono uppercase tracking-wider">
                <span>🔒 SSL Encrypted Checkout</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
