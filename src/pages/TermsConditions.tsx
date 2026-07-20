import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, FileText, CheckCircle } from 'lucide-react';

export const TermsConditions: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-1.5 text-xs text-gray-500 font-medium mb-8">
        <Link to="/" className="hover:text-blue-600 transition-colors">Home</Link>
        <ChevronRight size={12} />
        <span className="text-slate-900 font-bold">Terms & Conditions</span>
      </nav>

      {/* Main Content */}
      <div className="bg-white border border-gray-100 rounded-3xl p-8 sm:p-12 shadow-xs">
        <div className="flex items-center gap-3 pb-6 border-b border-gray-100 mb-8">
          <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl border border-blue-100">
            <FileText size={22} />
          </div>
          <div>
            <h1 className="font-sans font-extrabold text-2xl text-slate-950 tracking-tight leading-none">
              Terms & Conditions
            </h1>
            <p className="text-[10px] text-gray-400 font-mono mt-1">LAST UPDATED: JULY 15, 2026</p>
          </div>
        </div>

        <div className="flex flex-col gap-6 text-xs text-slate-600 leading-relaxed font-medium">
          <p>
            Welcome to VOLTTECH. By browsing, utilizing, or ordering premium electronics from our website, you explicitly consent to and agree to be bound by the following Terms and Conditions of service.
          </p>

          <h2 className="font-sans font-extrabold text-slate-900 uppercase tracking-wide text-xs mt-4">
            1. Pricing and Product Representation
          </h2>
          <p>
            While we strive for extreme precision, mock-up prices, stock quantities, and product image galleries may contain typographical slips. Prices are displayed in Pakistan Rupees (PKR) and are subject to immediate adjustment based on international exchange rates or custom taxation changes. In the event of an error, VOLTTECH reserves the right to cancel any outstanding order.
          </p>

          <h2 className="font-sans font-extrabold text-slate-900 uppercase tracking-wide text-xs mt-4">
            2. Order Validation and Processing
          </h2>
          <p>
            An order placement is not a binding commercial contract until our warehouse staff manually verifies your contact credentials and shipping address via telephone. Cash on Delivery packages require telephone confirmation before dispatching. Any fraudulent details or unverified lines will trigger immediate cancellation.
          </p>

          <h2 className="font-sans font-extrabold text-slate-900 uppercase tracking-wide text-xs mt-4">
            3. Warranty Claim Parameters
          </h2>
          <p>
            All products are protected by official brand-authorized warranties. These warranties protect against internal electronic component failure, mechanical chassis defect, or firmware bugs under standard operating usage. Warranties do NOT cover physical drop damage, custom water log, third-party software rooting, or unauthorized component modification.
          </p>

          <h2 className="font-sans font-extrabold text-slate-900 uppercase tracking-wide text-xs mt-4">
            4. Replacement and Claims Timeline
          </h2>
          <p>
            Our easy 7-day replacement program guarantees a brand-new factory-sealed box to replace defective products. Claim request lines must be raised with pictures or video evidence within exactly 168 hours (7 days) of delivery. Replacement parcels will be processed after collecting and evaluating the original unit.
          </p>
        </div>
      </div>
    </div>
  );
};
export { FileText, CheckCircle };
