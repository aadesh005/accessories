import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  ShieldCheck, 
  Truck, 
  RotateCcw, 
  CreditCard,
  Send
} from 'lucide-react';

export const Footer: React.FC = () => {
  const { addToast } = useCart();
  const [newsletterEmail, setNewsletterEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail.trim()) {
      addToast(`Thank you! ${newsletterEmail} has been subscribed to our newsletter.`, 'success');
      setNewsletterEmail('');
    } else {
      addToast('Please enter a valid email address.', 'error');
    }
  };

  return (
    <footer className="bg-slate-900 text-gray-300 mt-20 pt-16 border-t border-slate-800">
      {/* Premium Trust Badges Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 border-b border-slate-800 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-slate-800 rounded-xl text-blue-500">
            <Truck size={24} />
          </div>
          <div>
            <h4 className="font-bold text-white text-sm">Free Express Shipping</h4>
            <p className="text-xs text-gray-400 mt-1">Across Pakistan on all orders above Rs. 50,000</p>
          </div>
        </div>
        <div className="flex items-start gap-4">
          <div className="p-3 bg-slate-800 rounded-xl text-blue-500">
            <ShieldCheck size={24} />
          </div>
          <div>
            <h4 className="font-bold text-white text-sm">100% Original Products</h4>
            <p className="text-xs text-gray-400 mt-1">Direct from official brand authorized distributors</p>
          </div>
        </div>
        <div className="flex items-start gap-4">
          <div className="p-3 bg-slate-800 rounded-xl text-blue-500">
            <RotateCcw size={24} />
          </div>
          <div>
            <h4 className="font-bold text-white text-sm">Easy Returns & Claims</h4>
            <p className="text-xs text-gray-400 mt-1">7-day replacement and hassle-free warranty claims</p>
          </div>
        </div>
        <div className="flex items-start gap-4">
          <div className="p-3 bg-slate-800 rounded-xl text-blue-500">
            <CreditCard size={24} />
          </div>
          <div>
            <h4 className="font-bold text-white text-sm">Secure Payment Options</h4>
            <p className="text-xs text-gray-400 mt-1">Cash on Delivery, Bank Transfer, & Card Swipe</p>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Company Info */}
        <div className="flex flex-col gap-4">
          <span className="font-sans font-extrabold text-2xl tracking-tight text-white font-display">
            VOLT<span className="text-blue-500 underline decoration-blue-500 underline-offset-4">TECH</span>
          </span>
          <p className="text-xs text-gray-400 leading-relaxed">
            VoltTech is Pakistan’s premium multi-brand destination showcasing state-of-the-art consumer electronics, luxury mechanical keyboards, premium audio systems, and flagship smartphones.
          </p>
          <div className="flex flex-col gap-2.5 text-xs text-gray-300 font-medium mt-2">
            <span className="flex items-center gap-2.5">
              <Phone size={14} className="text-blue-500" />
              <span>021-111-353-287</span>
            </span>
            <span className="flex items-center gap-2.5">
              <Mail size={14} className="text-blue-500" />
              <span>support@volttech.com</span>
            </span>
            <span className="flex items-center gap-2.5">
              <MapPin size={14} className="text-blue-500" />
              <span>Block 4, Clifton, Karachi, Pakistan</span>
            </span>
            <span className="flex items-center gap-2.5">
              <Clock size={14} className="text-blue-500" />
              <span>10:00 AM - 09:00 PM (Mon - Sat)</span>
            </span>
          </div>
        </div>

        {/* Quick Shop Links */}
        <div>
          <h4 className="font-bold text-white text-sm uppercase tracking-wider mb-5 font-mono">Products Catalogue</h4>
          <ul className="flex flex-col gap-3 text-xs">
            <li>
              <Link to="/category/smartphones" className="text-gray-400 hover:text-white hover:underline transition-colors">Smartphones & Tablets</Link>
            </li>
            <li>
              <Link to="/category/laptops" className="text-gray-400 hover:text-white hover:underline transition-colors">Laptops & Computers</Link>
            </li>
            <li>
              <Link to="/category/audio" className="text-gray-400 hover:text-white hover:underline transition-colors">Audio & Headphones</Link>
            </li>
            <li>
              <Link to="/category/wearables" className="text-gray-400 hover:text-white hover:underline transition-colors">Smart Wearables</Link>
            </li>
            <li>
              <Link to="/category/cameras" className="text-gray-400 hover:text-white hover:underline transition-colors">Cameras & Lenses</Link>
            </li>
            <li>
              <Link to="/category/smarthome" className="text-gray-400 hover:text-white hover:underline transition-colors">Keyboards & Accessories</Link>
            </li>
          </ul>
        </div>

        {/* Customer Service */}
        <div>
          <h4 className="font-bold text-white text-sm uppercase tracking-wider mb-5 font-mono">Customer Care</h4>
          <ul className="flex flex-col gap-3 text-xs">
            <li>
              <Link to="/about" className="text-gray-400 hover:text-white hover:underline transition-colors">Our Story & Mission</Link>
            </li>
            <li>
              <Link to="/contact" className="text-gray-400 hover:text-white hover:underline transition-colors">Contact Support</Link>
            </li>
            <li>
              <Link to="/faq" className="text-gray-400 hover:text-white hover:underline transition-colors">Frequently Asked Questions</Link>
            </li>
            <li>
              <Link to="/privacy-policy" className="text-gray-400 hover:text-white hover:underline transition-colors">Privacy Policy</Link>
            </li>
            <li>
              <Link to="/terms-conditions" className="text-gray-400 hover:text-white hover:underline transition-colors">Terms & Conditions</Link>
            </li>
          </ul>
        </div>

        {/* Newsletter subscription */}
        <div className="flex flex-col gap-4">
          <h4 className="font-bold text-white text-sm uppercase tracking-wider font-mono">Stay Connected</h4>
          <p className="text-xs text-gray-400 leading-relaxed">
            Join our premium circular newsletter to receive flash sales notices, promotional discounts, and priority stock alerts.
          </p>
          <form onSubmit={handleSubscribe} className="flex relative mt-2">
            <input
              type="email"
              placeholder="Enter your email address"
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              className="w-full bg-slate-800 text-xs text-white placeholder-gray-500 border border-slate-700 rounded-xl px-4 py-3 pr-10 focus:outline-none focus:border-blue-500 transition-colors"
              required
            />
            <button
              type="submit"
              className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-blue-500 hover:text-white hover:bg-slate-700 rounded-lg transition-colors"
              aria-label="Subscribe to newsletter"
            >
              <Send size={14} />
            </button>
          </form>
          <div className="flex items-center gap-3 mt-4">
            <span className="text-xs text-gray-400 font-mono">Secure SSL Encrypted</span>
          </div>
        </div>
      </div>

      {/* Footer Bottom Bar */}
      <div className="bg-slate-950 py-6 border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-gray-500">
          <p>© 2026 VoltTech. Designed for premium tech showcase. All rights reserved.</p>
          <div className="flex gap-4">
            <span className="hover:text-gray-400 transition-colors">PKR Storefront</span>
            <span>|</span>
            <span className="hover:text-gray-400 transition-colors">Verified Original Guarantee</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
