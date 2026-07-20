import React from 'react';
import { Link } from 'react-router-dom';
import { Cpu, AlertTriangle } from 'lucide-react';

export const NotFound: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
      <div className="bg-white border border-gray-100 rounded-3xl p-12 sm:p-20 max-w-lg mx-auto shadow-xl">
        <div className="w-16 h-16 bg-rose-50 text-rose-500 rounded-full flex items-center justify-center mx-auto mb-6 border border-rose-100">
          <AlertTriangle size={28} />
        </div>

        <span className="text-[10px] font-extrabold text-rose-500 font-mono tracking-widest uppercase block mb-1">
          DIAGNOSTICS ERROR: 404
        </span>
        <h1 className="font-sans font-extrabold text-2xl sm:text-3xl text-slate-950 tracking-tight leading-none mb-4">
          Connection Interrupted
        </h1>
        <p className="text-xs text-slate-500 leading-relaxed max-w-xs mx-auto mb-8">
          The technology route you are trying to ping does not exist. It may have been relocated, sold out, or disconnected.
        </p>

        <div className="flex flex-col gap-3">
          <Link
            to="/"
            className="w-full text-center py-3 bg-slate-900 hover:bg-blue-600 hover:text-white text-white text-xs font-bold rounded-xl transition-all shadow-md focus:outline-none"
          >
            Go to Home Page
          </Link>
          <Link
            to="/shop"
            className="w-full text-center py-3 border border-slate-900 text-slate-900 text-xs font-bold rounded-xl hover:bg-slate-50 transition-all focus:outline-none"
          >
            Search Catalog
          </Link>
        </div>
      </div>
    </div>
  );
};
