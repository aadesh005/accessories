import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { 
  ChevronRight, 
  CreditCard, 
  Truck, 
  ShieldCheck, 
  Sparkles, 
  Cpu, 
  ShoppingBag,
  HelpCircle,
  Clock
} from 'lucide-react';

export const Checkout: React.FC = () => {
  const navigate = useNavigate();
  const { cart, getCartTotal, getCartCount, clearCart, coupon, discount, addToast } = useCart();

  // Form states
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: 'Karachi',
    postalCode: '',
    paymentMethod: 'cod',
    cardName: '',
    cardNumber: '',
    cardExpiry: '',
    cardCvc: '',
    notes: '',
  });

  const [isOrdering, setIsOrdering] = useState(false);
  const [orderId, setOrderId] = useState<string | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();

    // Validate main fields
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.phone || !formData.address) {
      addToast('Please fill in all required fields.', 'error');
      return;
    }

    setIsOrdering(true);

    // Simulate ordering latency
    setTimeout(() => {
      setIsOrdering(false);
      const generatedId = `EST-${Math.floor(100000 + Math.random() * 900000)}`;
      setOrderId(generatedId);
      clearCart();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 2000);
  };

  const formatPrice = (price: number) => {
    return `Rs. ${price.toLocaleString()}`;
  };

  const subtotal = getCartTotal();
  const discountAmount = subtotal * discount;
  const shippingFee = subtotal === 0 || subtotal > 50000 ? 0 : 1500;
  const grandTotal = subtotal - discountAmount + shippingFee;

  // Order Confirmed Success Screen
  if (orderId) {
    const deliveryDate = new Date();
    deliveryDate.setDate(deliveryDate.getDate() + 3);
    const dateString = deliveryDate.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <div className="bg-white border border-gray-100 rounded-3xl p-8 sm:p-12 shadow-xl">
          <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center shadow-lg mx-auto mb-6">
            <Sparkles size={28} className="animate-pulse" />
          </div>

          <span className="text-[10px] font-extrabold text-blue-600 font-mono tracking-widest uppercase block mb-1">
            CONGRATULATIONS PATRON!
          </span>
          <h1 className="font-sans font-extrabold text-2xl sm:text-3xl text-slate-950 tracking-tight leading-none mb-4">
            Your Order is Placed!
          </h1>
          <p className="text-xs text-slate-500 max-w-lg mx-auto leading-relaxed mb-8">
            Thank you for shopping at VOLTTECH. Your transaction has been verified successfully, and your parcel is currently being packaged at our Karachi warehouse.
          </p>

          <div className="bg-slate-50 border border-gray-100 rounded-2xl p-6 mb-8 text-left max-w-md mx-auto divide-y divide-gray-100 text-xs">
            <div className="py-2.5 flex justify-between font-mono font-bold">
              <span className="text-gray-400">Transaction ID</span>
              <span className="text-slate-950">{orderId}</span>
            </div>
            <div className="py-2.5 flex justify-between">
              <span className="text-gray-400 font-medium">Estimated Delivery Date</span>
              <span className="text-slate-950 font-bold">{dateString}</span>
            </div>
            <div className="py-2.5 flex justify-between">
              <span className="text-gray-400 font-medium">Payment Type</span>
              <span className="text-slate-950 font-bold capitalize">{formData.paymentMethod === 'cod' ? 'Cash on Delivery (COD)' : formData.paymentMethod === 'bank' ? 'Direct Bank Transfer' : 'Credit/Debit Card Swiped'}</span>
            </div>
            <div className="py-2.5 flex justify-between font-bold">
              <span className="text-gray-400">Total Sum Paid</span>
              <span className="text-blue-600 font-mono text-sm">{formatPrice(grandTotal)}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-md mx-auto">
            <Link
              to="/shop"
              className="w-full text-center py-3 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl transition-colors focus:outline-none"
            >
              Back to Catalog
            </Link>
            <Link
              to="/"
              className="w-full text-center py-3 border border-slate-900 text-slate-900 text-xs font-bold rounded-xl hover:bg-slate-50 transition-colors focus:outline-none"
            >
              Go to Home Page
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Handle empty cart state
  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <ShoppingBag size={48} className="mx-auto text-gray-300 mb-4" />
        <h2 className="font-sans font-extrabold text-2xl text-slate-900">Your basket is empty</h2>
        <p className="text-xs text-gray-500 mt-2">You need to have products in your cart before checking out.</p>
        <Link
          to="/shop"
          className="mt-6 inline-block bg-slate-900 text-white text-xs font-bold px-6 py-3 rounded-xl hover:bg-blue-600 hover:text-white transition-colors"
        >
          Browse Products Catalog
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-1.5 text-xs text-gray-500 font-medium mb-8">
        <Link to="/" className="hover:text-blue-600 transition-colors">Home</Link>
        <ChevronRight size={12} />
        <Link to="/cart" className="hover:text-blue-600 transition-colors">Shopping Bag</Link>
        <ChevronRight size={12} />
        <span className="text-slate-900 font-bold">Secure Checkout</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Input Form */}
        <div className="lg:col-span-8">
          <form onSubmit={handlePlaceOrder} className="flex flex-col gap-6">
            {/* Billing details block */}
            <div className="bg-white border border-gray-100 rounded-2xl p-6 sm:p-8 shadow-xs">
              <h2 className="font-sans font-extrabold text-lg text-slate-950 tracking-tight mb-6 pb-3 border-b border-gray-50 font-mono uppercase text-xs">
                Billing Details
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-extrabold text-slate-700 uppercase tracking-wide">First Name *</label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    className="bg-slate-50 border border-gray-200 rounded-xl px-4 py-2.5 text-xs text-slate-800 focus:outline-none focus:border-blue-600"
                    placeholder="Enter first name"
                    required
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-extrabold text-slate-700 uppercase tracking-wide">Last Name *</label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    className="bg-slate-50 border border-gray-200 rounded-xl px-4 py-2.5 text-xs text-slate-800 focus:outline-none focus:border-blue-600"
                    placeholder="Enter last name"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-extrabold text-slate-700 uppercase tracking-wide">Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="bg-slate-50 border border-gray-200 rounded-xl px-4 py-2.5 text-xs text-slate-800 focus:outline-none focus:border-blue-600"
                    placeholder="e.g. name@example.com"
                    required
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-extrabold text-slate-700 uppercase tracking-wide">Mobile / Phone Number *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="bg-slate-50 border border-gray-200 rounded-xl px-4 py-2.5 text-xs text-slate-800 focus:outline-none focus:border-blue-600"
                    placeholder="e.g. 0300-1234567"
                    required
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5 mb-4">
                <label className="text-[10px] font-extrabold text-slate-700 uppercase tracking-wide">Street Address *</label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  className="bg-slate-50 border border-gray-200 rounded-xl px-4 py-2.5 text-xs text-slate-800 focus:outline-none focus:border-blue-600"
                  placeholder="Apartment, suite, unit, block, house and street number"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-extrabold text-slate-700 uppercase tracking-wide">City / Province *</label>
                  <select
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    className="bg-slate-50 border border-gray-200 rounded-xl px-4 py-2.5 text-xs text-slate-800 focus:outline-none focus:border-blue-600 cursor-pointer"
                  >
                    <option value="Karachi">Karachi, Sindh</option>
                    <option value="Lahore">Lahore, Punjab</option>
                    <option value="Islamabad">Islamabad, Capital</option>
                    <option value="Peshawar">Peshawar, KPK</option>
                    <option value="Quetta">Quetta, Balochistan</option>
                    <option value="Faisalabad">Faisalabad, Punjab</option>
                    <option value="Multan">Multan, Punjab</option>
                  </select>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-extrabold text-slate-700 uppercase tracking-wide">Postal Code / Zip</label>
                  <input
                    type="text"
                    name="postalCode"
                    value={formData.postalCode}
                    onChange={handleInputChange}
                    className="bg-slate-50 border border-gray-200 rounded-xl px-4 py-2.5 text-xs text-slate-800 focus:outline-none focus:border-blue-600"
                    placeholder="e.g. 75500"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5 mt-4">
                <label className="text-[10px] font-extrabold text-slate-700 uppercase tracking-wide">Order Notes / Delivery instructions (Optional)</label>
                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleInputChange}
                  rows={3}
                  className="bg-slate-50 border border-gray-200 rounded-xl px-4 py-2.5 text-xs text-slate-800 focus:outline-none focus:border-blue-600 resize-none"
                  placeholder="Notes about your delivery, e.g. special instructions for carrier."
                />
              </div>
            </div>

            {/* Payment Method selection */}
            <div className="bg-white border border-gray-100 rounded-2xl p-6 sm:p-8 shadow-xs">
              <h2 className="font-sans font-extrabold text-lg text-slate-950 tracking-tight mb-6 pb-3 border-b border-gray-50 font-mono uppercase text-xs">
                Payment Method Selector
              </h2>

              <div className="flex flex-col gap-3">
                <label className={`flex items-start gap-3.5 p-4 border rounded-2xl cursor-pointer transition-all ${formData.paymentMethod === 'cod' ? 'border-blue-500 bg-blue-50/10' : 'border-gray-100 bg-slate-50 hover:border-gray-200'}`}>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="cod"
                    checked={formData.paymentMethod === 'cod'}
                    onChange={handleInputChange}
                    className="mt-0.5 accent-blue-600"
                  />
                  <div>
                    <span className="block text-xs font-bold text-slate-900 font-mono uppercase">Cash On Delivery (COD)</span>
                    <span className="block text-[10px] text-gray-500 mt-0.5 leading-relaxed">Pay with cash when the parcel is delivered directly to your doorstep. (Highly Recommended)</span>
                  </div>
                </label>

                <label className={`flex items-start gap-3.5 p-4 border rounded-2xl cursor-pointer transition-all ${formData.paymentMethod === 'bank' ? 'border-blue-500 bg-blue-50/10' : 'border-gray-100 bg-slate-50 hover:border-gray-200'}`}>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="bank"
                    checked={formData.paymentMethod === 'bank'}
                    onChange={handleInputChange}
                    className="mt-0.5 accent-blue-600"
                  />
                  <div>
                    <span className="block text-xs font-bold text-slate-900 font-mono uppercase">Direct Bank Transfer</span>
                    <span className="block text-[10px] text-gray-500 mt-0.5 leading-relaxed">Transfer payment directly to our HBL or Alfalah commercial accounts. Share receipt screenshot on WhatsApp support.</span>
                  </div>
                </label>

                <label className={`flex items-start gap-3.5 p-4 border rounded-2xl cursor-pointer transition-all ${formData.paymentMethod === 'card' ? 'border-blue-500 bg-blue-50/10' : 'border-gray-100 bg-slate-50 hover:border-gray-200'}`}>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="card"
                    checked={formData.paymentMethod === 'card'}
                    onChange={handleInputChange}
                    className="mt-0.5 accent-blue-600"
                  />
                  <div className="flex-1">
                    <span className="block text-xs font-bold text-slate-900 font-mono uppercase flex items-center justify-between">
                      Credit / Debit Card Swipe (Secure Checkout)
                      <CreditCard size={14} className="text-gray-400" />
                    </span>
                    <span className="block text-[10px] text-gray-500 mt-0.5 mb-3 leading-relaxed">Accepting all Visa, MasterCard, UnionPay, and PayPak cards. Processed securely via 3D authentication.</span>

                    {formData.paymentMethod === 'card' && (
                      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 mt-3 p-4 bg-white border border-gray-100 rounded-xl animate-in fade-in slide-in-from-top-2 duration-200">
                        <div className="sm:col-span-12 flex flex-col gap-1">
                          <label className="text-[9px] font-bold text-slate-600 uppercase font-mono">Cardholder Name</label>
                          <input
                            type="text"
                            name="cardName"
                            value={formData.cardName}
                            onChange={handleInputChange}
                            className="bg-slate-50 border border-gray-200 rounded-lg px-3 py-2 text-[11px] focus:outline-none focus:border-blue-600"
                            placeholder="Name as written on card"
                          />
                        </div>
                        <div className="sm:col-span-6 flex flex-col gap-1">
                          <label className="text-[9px] font-bold text-slate-600 uppercase font-mono">Card Number</label>
                          <input
                            type="text"
                            name="cardNumber"
                            value={formData.cardNumber}
                            onChange={handleInputChange}
                            className="bg-slate-50 border border-gray-200 rounded-lg px-3 py-2 text-[11px] focus:outline-none focus:border-blue-600 font-mono"
                            placeholder="16-Digit Card Number"
                          />
                        </div>
                        <div className="sm:col-span-3 flex flex-col gap-1">
                          <label className="text-[9px] font-bold text-slate-600 uppercase font-mono">Expiry Date</label>
                          <input
                            type="text"
                            name="cardExpiry"
                            value={formData.cardExpiry}
                            onChange={handleInputChange}
                            className="bg-slate-50 border border-gray-200 rounded-lg px-3 py-2 text-[11px] focus:outline-none focus:border-blue-600 font-mono"
                            placeholder="MM/YY"
                          />
                        </div>
                        <div className="sm:col-span-3 flex flex-col gap-1">
                          <label className="text-[9px] font-bold text-slate-600 uppercase font-mono">CVC Security</label>
                          <input
                            type="text"
                            name="cardCvc"
                            value={formData.cardCvc}
                            onChange={handleInputChange}
                            className="bg-slate-50 border border-gray-200 rounded-lg px-3 py-2 text-[11px] focus:outline-none focus:border-blue-600 font-mono"
                            placeholder="3-Digits"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </label>
              </div>
            </div>
          </form>
        </div>

        {/* Right Column: Order summary and action buttons */}
        <div className="lg:col-span-4 sticky top-24">
          <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-md shadow-slate-200/20 flex flex-col gap-6">
            <h3 className="font-bold text-slate-950 text-xs uppercase tracking-wider pb-3 border-b border-gray-50 font-mono">
              Order Summary
            </h3>

            {/* Cart products listing snapshot */}
            <div className="max-h-56 overflow-y-auto divide-y divide-gray-50 flex flex-col gap-3 pr-1">
              {cart.map((item) => (
                <div key={`${item.product.id}-${item.selectedColor}`} className="pt-2 flex gap-3">
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-10 h-10 rounded-lg object-cover bg-slate-50 border border-gray-100 flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <span className="text-[11px] font-bold text-slate-900 block truncate">{item.product.name}</span>
                    <span className="text-[9px] text-gray-400 font-mono block">Color: {item.selectedColor}</span>
                    <span className="text-[10px] text-gray-500 font-medium block mt-0.5">{item.quantity} × {formatPrice(item.product.price)}</span>
                  </div>
                  <span className="text-xs font-bold text-slate-950 font-mono self-center">
                    {formatPrice(item.product.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            {/* Calculations summaries */}
            <div className="border-t border-gray-50 pt-4 flex flex-col gap-3 text-xs font-medium text-slate-600">
              <div className="flex justify-between">
                <span>Cart Subtotal</span>
                <span className="font-bold text-slate-900 font-mono">{formatPrice(subtotal)}</span>
              </div>

              {coupon && (
                <div className="flex justify-between text-emerald-600 bg-emerald-50/50 p-2.5 rounded-lg border border-emerald-100">
                  <span>Discount ({coupon})</span>
                  <span className="font-extrabold font-mono">-{formatPrice(discountAmount)}</span>
                </div>
              )}

              <div className="flex justify-between">
                <span>Express Shipping</span>
                <span className="font-bold text-slate-900 font-mono">
                  {shippingFee === 0 ? <span className="text-emerald-600 font-bold">FREE DELIVERY</span> : formatPrice(shippingFee)}
                </span>
              </div>

              <div className="flex justify-between items-baseline border-t border-gray-50 pt-4 mt-1">
                <span className="text-xs font-bold text-slate-900 uppercase tracking-wide">Grand Total</span>
                <span className="text-lg sm:text-xl font-extrabold text-slate-950 font-mono">
                  {formatPrice(grandTotal)}
                </span>
              </div>
            </div>

            {/* Place Order Trigger Button */}
            <button
              onClick={handlePlaceOrder}
              disabled={isOrdering}
              className="w-full bg-slate-900 hover:bg-blue-600 hover:text-white text-white font-extrabold py-4 rounded-xl transition-all flex items-center justify-center gap-2 text-xs shadow-md disabled:opacity-60 disabled:cursor-not-allowed uppercase tracking-wider"
            >
              {isOrdering ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Verifying Transaction...
                </>
              ) : (
                'Confirm & Place Order'
              )}
            </button>

            <div className="flex flex-col gap-2 p-3 bg-slate-50 rounded-xl text-[10px] text-slate-500 font-medium leading-relaxed border border-gray-50">
              <span className="flex items-center gap-1.5 font-bold text-slate-700">
                <ShieldCheck size={12} className="text-blue-600" />
                SSL Secure Shopping Guarantee
              </span>
              <span>All payment methods, credit details, and phone diagnostics remain strictly encrypted and confidential.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
