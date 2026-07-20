import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Send, 
  MessageSquare, 
  ShieldCheck,
  CheckCircle2,
  ChevronRight
} from 'lucide-react';
import { Link } from 'react-router-dom';

export const Contact: React.FC = () => {
  const { addToast } = useCart();
  
  // Contact form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      addToast('Please fill in your name, email, and message.', 'error');
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API request delay
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      addToast('Message dispatched successfully! Our support desk will reach out.', 'success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 1500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-1.5 text-xs text-gray-500 font-medium mb-8">
        <Link to="/" className="hover:text-blue-600 transition-colors">Home</Link>
        <ChevronRight size={12} />
        <span className="text-slate-900 font-bold">Contact Support</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* LEFT COLUMN: Contact Form */}
        <div className="lg:col-span-7 bg-white border border-gray-100 rounded-3xl p-6 sm:p-8 shadow-xs">
          <span className="text-[10px] font-extrabold text-blue-600 font-mono tracking-widest uppercase block mb-1">
            VERIFIED EXPERT CORRESPONDENCE
          </span>
          <h1 className="font-sans font-extrabold text-2xl sm:text-3xl text-slate-950 tracking-tight leading-none mb-4">
            Get In Touch
          </h1>
          <p className="text-xs text-slate-500 leading-relaxed mb-8 max-w-xl">
            Have queries regarding specifications compatibility (e.g. keyboard mounting, PC processor cooling capacity, lens mount formats) or custom shipping? Drop us a line.
          </p>

          {submitted ? (
            <div className="bg-emerald-50 border border-emerald-100 p-8 rounded-2xl text-center flex flex-col items-center gap-3 animate-in fade-in zoom-in-95 duration-200">
              <CheckCircle2 size={36} className="text-emerald-600" />
              <h3 className="font-bold text-slate-900 text-sm uppercase tracking-wide">Message Dispatched!</h3>
              <p className="text-[11px] text-emerald-800 leading-relaxed max-w-sm">
                Thank you, your support ticket has been registered successfully. Our certified technicians will respond to your registered email address within 2-4 business hours.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-2 text-xs font-bold text-slate-900 underline hover:text-blue-600 focus:outline-none"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-extrabold text-slate-700 uppercase tracking-wide">Your Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter full name"
                    className="bg-slate-50 border border-gray-200 rounded-xl px-4 py-2.5 text-xs text-slate-800 focus:outline-none focus:border-blue-600"
                    required
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-extrabold text-slate-700 uppercase tracking-wide">Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Enter email address"
                    className="bg-slate-50 border border-gray-200 rounded-xl px-4 py-2.5 text-xs text-slate-800 focus:outline-none focus:border-blue-600"
                    required
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-extrabold text-slate-700 uppercase tracking-wide">Subject (Optional)</label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  placeholder="e.g. Corporate Laptop Purchase, Warranty claim support"
                  className="bg-slate-50 border border-gray-200 rounded-xl px-4 py-2.5 text-xs text-slate-800 focus:outline-none focus:border-blue-600"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-extrabold text-slate-700 uppercase tracking-wide">Detailed Message *</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={5}
                  placeholder="Describe your technical inquiry or specific support request..."
                  className="bg-slate-50 border border-gray-200 rounded-xl px-4 py-2.5 text-xs text-slate-800 focus:outline-none focus:border-blue-600 resize-none"
                  required
                />
              </div>

              {/* Submit trigger button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-2 w-full bg-slate-900 hover:bg-blue-600 hover:text-white text-white font-extrabold py-3.5 rounded-xl transition-all flex items-center justify-center gap-2 text-xs"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Dispatching Ticket...
                  </>
                ) : (
                  <>
                    <Send size={14} />
                    Dispatch Message
                  </>
                )}
              </button>
            </form>
          )}
        </div>

        {/* RIGHT COLUMN: Contact cards, times, custom tailwind map design */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          {/* Quick contact card */}
          <div className="bg-slate-900 text-white border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-md">
            <h3 className="font-bold text-white text-xs uppercase tracking-wider mb-5 font-mono">
              Fulfillment & Consulting
            </h3>

            <div className="flex flex-col gap-4.5 text-xs text-gray-300">
              <div className="flex items-start gap-3">
                <MapPin size={18} className="text-blue-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-white mb-0.5">Physical Experience Lounge</h4>
                  <p className="text-[11px] text-gray-400">Block 4, Clifton, Karachi, Pakistan</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone size={18} className="text-blue-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-white mb-0.5">National Call Center</h4>
                  <p className="text-[11px] text-gray-400">021-111-353-287 (10:00 AM - 09:00 PM)</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail size={18} className="text-blue-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-white mb-0.5">Support Inbox Correspondence</h4>
                  <p className="text-[11px] text-gray-400 font-mono">support@volttech.com</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock size={18} className="text-blue-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-white mb-0.5">Working Hours</h4>
                  <p className="text-[11px] text-gray-400">Monday - Saturday (10 AM to 9 PM)</p>
                </div>
              </div>
            </div>
          </div>

          {/* Fully styled Tailwind map card */}
          <div className="bg-white border border-gray-100 rounded-3xl p-5 shadow-xs relative overflow-hidden flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-slate-500 font-mono uppercase tracking-wide">Clifton Karachi Map</span>
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></span>
            </div>

            {/* Custom Tailwind CSS graphic representing map grid */}
            <div className="aspect-video bg-slate-950 rounded-2xl relative overflow-hidden border border-slate-900 shadow-inner flex items-center justify-center p-4">
              {/* Map grid lines layout */}
              <div className="absolute inset-0 grid grid-cols-12 divide-x divide-slate-900/40 opacity-30">
                {Array.from({ length: 12 }).map((_, i) => <div key={i}></div>)}
              </div>
              <div className="absolute inset-0 grid grid-rows-6 divide-y divide-slate-900/40 opacity-30">
                {Array.from({ length: 6 }).map((_, i) => <div key={i}></div>)}
              </div>
              {/* Central stylized sea / road curves */}
              <div className="absolute left-0 bottom-0 w-24 h-24 bg-sky-950/40 rounded-full filter blur-md -translate-x-4 translate-y-4"></div>
              {/* Mock road coordinates lines */}
              <div className="absolute top-1/3 left-0 right-0 h-1 bg-slate-800/80 -rotate-12"></div>
              <div className="absolute top-1/2 left-0 right-0 h-1 bg-slate-800/80 rotate-6"></div>
              <div className="absolute top-0 bottom-0 left-1/3 w-1 bg-slate-800/80 rotate-12"></div>

              {/* Pin indicator marker */}
              <div className="relative z-10 flex flex-col items-center animate-bounce">
                <div className="w-3 h-3 bg-blue-600 rounded-full border-2 border-white flex items-center justify-center shadow-lg shadow-blue-500/50"></div>
                <div className="w-1.5 h-1.5 bg-blue-600 rounded-full transform -translate-y-1"></div>
              </div>

              {/* Map floating labels */}
              <div className="absolute top-4 left-4 bg-slate-900/80 backdrop-blur-xs text-white text-[9px] font-mono tracking-wider px-2 py-0.5 rounded border border-slate-800">
                KHI CENTR-01
              </div>
              <div className="absolute bottom-4 right-4 bg-slate-900/80 backdrop-blur-xs text-white text-[9px] font-mono px-2 py-0.5 rounded border border-slate-800">
                MARINE ROAD
              </div>
            </div>
            
            <p className="text-[10px] text-gray-400 font-semibold leading-relaxed text-center font-mono">
              📍 Coordinates: 24.8138° N, 67.0315° E
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
export { Link };
