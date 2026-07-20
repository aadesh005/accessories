import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Truck, RotateCcw, Award, Users, MapPin, Check } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero Banner Section */}
      <section className="bg-slate-950 text-white rounded-3xl overflow-hidden py-16 sm:py-20 px-6 sm:px-12 mb-16 relative border border-slate-800 shadow-xl">
        {/* Decorative blur */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl"></div>

        <div className="max-w-3xl flex flex-col gap-5 text-left relative z-10">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-full text-xs font-semibold text-blue-400 font-mono tracking-wider w-fit">
            🏛️ SINCE 2018 IN PAKISTAN
          </span>
          <h1 className="font-sans font-extrabold text-3xl sm:text-5xl tracking-tight leading-none text-white">
            Our Story & <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500">
              Tech Philosophy
            </span>
          </h1>
          <p className="text-xs sm:text-sm text-gray-300 leading-relaxed max-w-2xl">
            VOLTTECH was established to address a vital gap in the local market: access to authentic, brand-new, high-end consumer electronics. Over the years, we have transitioned from a physical retail storefront in Clifton, Karachi to a nationwide eCommerce hub, delivering premium laptops, mechanical keyboards, and audio equipment with uncompromised customer service.
          </p>
        </div>
      </section>

      {/* Core Values Bento Grid */}
      <section className="mb-20">
        <div className="text-center mb-12">
          <span className="text-[10px] font-extrabold text-blue-600 font-mono tracking-widest uppercase block mb-1">OUR FOUNDATIONAL METRICS</span>
          <h2 className="font-sans font-extrabold text-2xl sm:text-3xl text-slate-950 tracking-tight">What Defines VOLTTECH</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white border border-gray-100 rounded-2xl p-8 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 bg-blue-50 text-blue-600 border border-blue-100 rounded-xl flex items-center justify-center mb-6">
                <Award size={22} />
              </div>
              <h3 className="font-bold text-slate-900 text-sm uppercase tracking-wider mb-2 font-mono">100% Original Sourced</h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                We maintain active partnerships with authorized international distributors for brands like Apple, Dell, Sony, DJI, and Keychron, assuring that every boxed product carries genuine serial tags and active brand warranties.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-gray-50 flex items-center text-xs font-semibold text-blue-600 font-mono">
              🛡️ Brand Warranty Checked
            </div>
          </div>

          <div className="bg-white border border-gray-100 rounded-2xl p-8 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 bg-blue-50 text-blue-600 border border-blue-100 rounded-xl flex items-center justify-center mb-6">
                <Truck size={22} />
              </div>
              <h3 className="font-bold text-slate-900 text-sm uppercase tracking-wider mb-2 font-mono">Express Nationwide Shipping</h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                Through our logistical warehouses in Karachi, Lahore, and Islamabad, we process and dispatch orders within hours, guaranteeing secure delivery to any major city in Pakistan within 48-72 business hours.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-gray-50 flex items-center text-xs font-semibold text-blue-600 font-mono">
              📦 Secure Transit Insurance
            </div>
          </div>

          <div className="bg-white border border-gray-100 rounded-2xl p-8 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 bg-blue-50 text-blue-600 border border-blue-100 rounded-xl flex items-center justify-center mb-6">
                <Users size={22} />
              </div>
              <h3 className="font-bold text-slate-900 text-sm uppercase tracking-wider mb-2 font-mono">Patron-Centric Support</h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                Unlike traditional box movers, our support desk is staffed by technical experts who understand the nuances of high-refresh rate gaming monitors, custom keyboard switches, and complex camera configurations.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-gray-50 flex items-center text-xs font-semibold text-blue-600 font-mono">
              💬 Experts On Standby
            </div>
          </div>
        </div>
      </section>

      {/* Our Mission Statements Columns */}
      <section className="bg-slate-50 border border-gray-100 rounded-3xl p-8 sm:p-12 mb-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 flex flex-col gap-4">
          <span className="text-[10px] font-extrabold text-blue-600 font-mono tracking-widest uppercase block mb-1">A VISIONARY STANDARD</span>
          <h2 className="font-sans font-extrabold text-2xl sm:text-3xl text-slate-950 tracking-tight leading-snug">
            Bridging the Authenticity Gap in Local Consumer Technology
          </h2>
          <p className="text-xs text-slate-600 leading-relaxed">
            Our mission is to establish a premium technology retail model built entirely on transparency. We believe Pakistani tech consumers should have access to the exact same boxed electronics, premium support, and dynamic hardware varieties that global buyers enjoy. No copycat clones, no gray-market custom hassles, and no unboxed compromises.
          </p>
        </div>

        <div className="lg:col-span-6 flex flex-col gap-3.5">
          <div className="flex items-start gap-3 p-4 bg-white rounded-xl border border-gray-100">
            <span className="p-1 bg-blue-50 text-blue-800 rounded-md mt-0.5"><Check size={10} className="stroke-[3]" /></span>
            <div>
              <h4 className="text-xs font-bold text-slate-900">Direct Sourcing Alliances</h4>
              <p className="text-[10px] text-gray-400 mt-1 leading-normal">Bypassing intermediate merchants to maintain competitive local pricing structure.</p>
            </div>
          </div>
          <div className="flex items-start gap-3 p-4 bg-white rounded-xl border border-gray-100">
            <span className="p-1 bg-blue-50 text-blue-800 rounded-md mt-0.5"><Check size={10} className="stroke-[3]" /></span>
            <div>
              <h4 className="text-xs font-bold text-slate-900">Verified Technical Quality Controls</h4>
              <p className="text-[10px] text-gray-400 mt-1 leading-normal">Every shipped unit undergoes automated visual casing checks for pristine box conditions.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Meet the founders or team segment */}
      <section className="text-center py-6">
        <h2 className="font-sans font-extrabold text-xl sm:text-2xl text-slate-950 mb-10">Our Retail Presence</h2>
        <div className="flex flex-col sm:flex-row justify-center items-center gap-6 text-xs text-slate-600 max-w-xl mx-auto font-medium leading-relaxed bg-white border border-gray-100 p-6 rounded-2xl shadow-xs">
          <MapPin size={24} className="text-blue-600 shrink-0" />
          <p className="text-left">
            We operate our centralized fulfillment base and corporate retail consulting lounge in <b>Block 4, Clifton, Karachi</b>, welcoming technology enthusiasts to preview flagship workstations, mechanical switches, and high-res audio setups on appointment basis.
          </p>
        </div>
      </section>
    </div>
  );
};
export { ShieldCheck, Truck, RotateCcw };
