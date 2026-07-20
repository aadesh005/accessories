import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, ShieldAlert, Lock, Eye } from 'lucide-react';

export const PrivacyPolicy: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-1.5 text-xs text-gray-500 font-medium mb-8">
        <Link to="/" className="hover:text-blue-600 transition-colors">Home</Link>
        <ChevronRight size={12} />
        <span className="text-slate-900 font-bold">Privacy Policy</span>
      </nav>

      {/* Main Content */}
      <div className="bg-white border border-gray-100 rounded-3xl p-8 sm:p-12 shadow-xs">
        <div className="flex items-center gap-3 pb-6 border-b border-gray-100 mb-8">
          <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl border border-blue-100">
            <Lock size={22} />
          </div>
          <div>
            <h1 className="font-sans font-extrabold text-2xl text-slate-950 tracking-tight leading-none">
              Privacy Policy
            </h1>
            <p className="text-[10px] text-gray-400 font-mono mt-1">LAST REVISED: JULY 15, 2026</p>
          </div>
        </div>

        <div className="flex flex-col gap-6 text-xs text-slate-600 leading-relaxed font-medium">
          <p>
            At VOLTTECH, we hold the privacy and security of our online patrons under the highest standards. This Privacy Policy documents how we collect, safeguard, process, and handle personal credentials when you use our premium eCommerce showcase storefront.
          </p>

          <h2 className="font-sans font-extrabold text-slate-900 uppercase tracking-wide text-xs mt-4">
            1. What Information We Gather
          </h2>
          <p>
            We collect personal information necessary to verify checkout transactions, coordinate nationwide courier deliveries, and respond to expert support inquiries. This includes:
          </p>
          <ul className="list-disc pl-5 flex flex-col gap-2">
            <li><b>Contact Details:</b> Name, email address, telephone numbers, and billing/shipping addresses.</li>
            <li><b>Payment Verification:</b> Simulated transaction IDs, direct bank transfer details, and encrypted card swiping indicators. We do NOT store full credit/debit card numbers in our servers.</li>
            <li><b>Technical Logs:</b> IP addresses, browser specifications, operating system versions, and static navigation patterns to optimize site load times.</li>
          </ul>

          <h2 className="font-sans font-extrabold text-slate-900 uppercase tracking-wide text-xs mt-4">
            2. How We Safeguard Your Credentials
          </h2>
          <p>
            Our eCommerce platform utilizes 128-bit Secure Sockets Layer (SSL) encryption for all checkout procedures and form submissions. Personal shipping databases and contact entries are isolated from public directories, protecting your details from scraping, data leaks, or corporate espionage.
          </p>

          <h2 className="font-sans font-extrabold text-slate-900 uppercase tracking-wide text-xs mt-4">
            3. Sharing of Technical Data
          </h2>
          <p>
            VOLTTECH will never lease, trade, or sell your customer metrics to secondary third-party advertisers. We only share details with certified shipping carriers (e.g. TCS, Leopards) and secure banking gateways solely to package, dispatch, and process your electronic transactions.
          </p>

          <h2 className="font-sans font-extrabold text-slate-900 uppercase tracking-wide text-xs mt-4">
            4. Your Consent and Rights
          </h2>
          <p>
            By submitting order forms on our showcase application, you authorize our warehouse to contact you over email or telephone for order verification. If you wish to opt-out of newsletters or request complete erasure of your transaction histories from our local databases, please reach our Clifton compliance officer at <b className="text-slate-800">support@volttech.com</b>.
          </p>
        </div>
      </div>
    </div>
  );
};
export { ShieldAlert, Lock, Eye };
