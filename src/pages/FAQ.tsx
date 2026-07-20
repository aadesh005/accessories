import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { HelpCircle, ChevronRight, ChevronDown, ChevronUp, Clock, FileQuestion, MapPin } from 'lucide-react';

interface FaqItem {
  id: number;
  question: string;
  answer: string;
}

export const FAQ: React.FC = () => {
  // FAQs list
  const faqs: FaqItem[] = [
    {
      id: 1,
      question: 'Are all electronic products sold on VOLTTECH 100% original and new?',
      answer: 'Yes, absolutely. We have a strict zero-compromise policy on counterfeit, copycat, or unboxed products. We import our electronics directly through certified brand partnerships and authorized distributors. Every item is packed in original sealed boxes with authentic factory serial tags.'
    },
    {
      id: 2,
      question: 'Do you offer nationwide delivery across Pakistan? What are the delivery times?',
      answer: 'Yes, we deliver to all major cities and towns across Pakistan. For orders located in Karachi, delivery normally takes 24 to 48 business hours. For Islamabad, Lahore, Peshawar, Faisalabad, Multan, and other cities, delivery takes 48 to 72 business hours.'
    },
    {
      id: 3,
      question: 'How does the Cash on Delivery (COD) payment method work?',
      answer: 'Cash on Delivery (COD) is our most popular and convenient payment method. When placing your order, simply select the COD option in checkout. We will package and ship your products securely. Once our logistics carrier (Leopards or TCS) arrives at your door, inspect the sealed parcel box and pay the total PKR sum in cash to the delivery representative.'
    },
    {
      id: 4,
      question: 'What is your easy 7-day replacement policy?',
      answer: 'We want you to shop with absolute confidence. If your product arrives with any manufacturing defects, physical damages, or doesn’t match the specifications list, you can submit a replacement claim within 7 days of delivery. Simply contact support@volttech.com or WhatsApp us, and we will collect the item and deliver a brand-new factory-sealed replacement unit.'
    },
    {
      id: 5,
      question: 'How do I claim a brand warranty for custom laptops or mirrorless cameras?',
      answer: 'Every high-end electronic item on VOLTTECH comes with an official brand warranty (typically 1 year). In the product box, you will find an authorized stamped warranty card. You can either take this card to any official brand service center in Karachi, Lahore, or Islamabad, or send the item back to our Clifton warehouse, and our team will handle the claims processing for you.'
    },
    {
      id: 6,
      question: 'Can I pay with credit/debit cards or direct bank transfer?',
      answer: 'Yes. We support secure online credit/debit card swipe checkouts (Visa, MasterCard, UnionPay, PayPak) protected by 3D authentication protocol. Additionally, you can choose Direct Bank Transfer and transfer funds directly to our verified HBL or Alfalah commercial accounts, then send us a screenshot of the transaction receipt.'
    }
  ];

  const [openId, setOpenId] = useState<number | null>(1);

  const toggleFaq = (id: number) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-1.5 text-xs text-gray-500 font-medium mb-6">
        <Link to="/" className="hover:text-blue-600 transition-colors">Home</Link>
        <ChevronRight size={12} />
        <span className="text-slate-900 font-bold">Frequently Asked Questions</span>
      </nav>

      {/* Header info */}
      <div className="text-center mb-12 flex flex-col items-center gap-3">
        <div className="w-12 h-12 bg-blue-50 text-blue-600 border border-blue-100 rounded-xl flex items-center justify-center">
          <FileQuestion size={24} />
        </div>
        <span className="text-[10px] font-extrabold text-blue-600 font-mono tracking-widest uppercase block mb-1">
          SELF-HEAL TECHNICAL SUPPORT
        </span>
        <h1 className="font-sans font-extrabold text-2xl sm:text-3xl text-slate-950 tracking-tight leading-none">
          Frequently Asked Questions
        </h1>
        <p className="text-xs text-slate-500 leading-relaxed max-w-lg">
          Explore quick diagnostic answers regarding warranty protocols, nationwide delivery, card swiping, and Cash on Delivery checks.
        </p>
      </div>

      {/* Accordion list */}
      <div className="flex flex-col gap-4">
        {faqs.map((faq) => {
          const isOpen = openId === faq.id;
          return (
            <div
              key={faq.id}
              className={`bg-white border rounded-2xl transition-all duration-300 overflow-hidden ${
                isOpen ? 'border-blue-500 shadow-lg shadow-blue-500/5' : 'border-gray-100 hover:border-gray-200'
              }`}
            >
              <button
                onClick={() => toggleFaq(faq.id)}
                className="w-full text-left p-5 sm:p-6 flex justify-between items-center gap-4 focus:outline-none"
              >
                <span className="font-sans font-bold text-slate-900 text-xs sm:text-sm">
                  {faq.question}
                </span>
                <span className="p-1.5 rounded-lg bg-slate-50 text-slate-400 shrink-0">
                  {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </span>
              </button>

              {isOpen && (
                <div className="px-5 sm:px-6 pb-5 sm:pb-6 text-xs text-slate-600 leading-relaxed border-t border-gray-50 pt-4 animate-in fade-in duration-200">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Still have questions */}
      <div className="mt-16 bg-slate-50 border border-gray-100 rounded-2xl p-6 text-center max-w-xl mx-auto flex flex-col sm:flex-row items-center gap-4 text-xs">
        <HelpCircle size={24} className="text-blue-600 shrink-0" />
        <p className="text-left font-medium text-slate-600 flex-1">
          Still have unanswered inquiries regarding keyboard layouts, laptop thermal specs, or customized payment? Reach our certified tech desk directly.
        </p>
        <Link
          to="/contact"
          className="bg-slate-900 text-white text-[11px] font-bold px-4 py-2.5 rounded-lg hover:bg-blue-600 hover:text-white transition-colors shrink-0"
        >
          Contact Support Desk
        </Link>
      </div>
    </div>
  );
};
export { HelpCircle, ChevronRight, ChevronDown, ChevronUp, Clock, FileQuestion, MapPin };
