import React from 'react';
import { Link } from 'react-router-dom';
import { PRODUCTS, CATEGORIES } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { 
  ArrowRight, 
  Cpu, 
  Smartphone, 
  Laptop, 
  Headphones, 
  Watch, 
  Camera, 
  Home as HomeIcon,
  ShoppingBag,
  Clock,
  Star
} from 'lucide-react';

const CategoryIcon: React.FC<{ iconName: string; size?: number }> = ({ iconName, size = 24 }) => {
  switch (iconName) {
    case 'Smartphone': return <Smartphone size={size} />;
    case 'Laptop': return <Laptop size={size} />;
    case 'Headphones': return <Headphones size={size} />;
    case 'Watch': return <Watch size={size} />;
    case 'Camera': return <Camera size={size} />;
    case 'Home': return <HomeIcon size={size} />;
    default: return <Cpu size={size} />;
  }
};

export const Home: React.FC = () => {
  // Filters for best sellers, new arrivals, featured
  const bestSellers = PRODUCTS.filter(p => p.badge === 'Best Seller').slice(0, 4);
  const newArrivals = PRODUCTS.filter(p => p.badge === 'New').slice(0, 4);
  const featuredProducts = PRODUCTS.filter(p => p.badge === 'Featured' || p.id === 'p1' || p.id === 'p5').slice(0, 4);

  return (
    <div className="w-full">
      {/* 1. Hero Banner */}
      <section className="relative bg-slate-950 text-white py-20 lg:py-28 overflow-hidden">
        {/* Ambient background blur */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl -translate-y-12 translate-x-12 z-0"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl translate-y-12 -translate-x-12 z-0"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col gap-6 text-left">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-full text-xs font-semibold text-blue-400 font-mono tracking-wider w-fit">
              🚀 EXCLUSIVE MULTI-BRAND LAUNCH
            </span>
            <h1 className="font-sans font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight text-white leading-none">
              State-of-the-Art <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-blue-500">
                Premium Tech
              </span>
            </h1>
            <p className="text-sm sm:text-base text-gray-300 max-w-xl leading-relaxed">
              Explore Pakistan's finest collection of official high-performance computers, titanium flagships, spatial acoustics soundbars, and bespoke mechanical keyboards. Experience pure design and performance.
            </p>
            <div className="flex flex-wrap gap-4 mt-2">
              <Link
                to="/shop"
                className="bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm px-7 py-3.5 rounded-xl transition-all shadow-lg hover:shadow-blue-500/20 hover:scale-[1.02]"
              >
                Explore Catalogue
              </Link>
              <Link
                to="/category/laptops"
                className="bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-white font-semibold text-sm px-7 py-3.5 rounded-xl transition-all"
              >
                Workstation Hub
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="relative z-10 rounded-3xl overflow-hidden border border-slate-800 bg-slate-900 shadow-2xl shadow-slate-950/50 aspect-video lg:aspect-square flex items-center justify-center group">
              <img
                src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80"
                alt="Featured Premium Sonar-X1 Headphones"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex flex-col justify-end p-6">
                <span className="text-[10px] font-bold text-blue-400 font-mono uppercase tracking-widest mb-1">RECOMMENDED AT SITE</span>
                <h3 className="text-lg font-bold text-white leading-tight">Sonar-X1 Hybrid Active Noise Cancelling Headphones</h3>
                <p className="text-xs text-gray-300 font-mono mt-1">From Rs. 65,000</p>
              </div>
            </div>
            {/* Design accents */}
            <div className="absolute -bottom-4 -right-4 w-48 h-48 bg-gradient-to-tr from-blue-500 to-blue-600 rounded-3xl -z-10 opacity-20 blur-xl"></div>
          </div>
        </div>
      </section>

      {/* 2. Featured Categories Section */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-10">
          <div>
            <span className="text-[10px] font-extrabold text-blue-600 font-mono tracking-widest uppercase block mb-1">ENGINEERED DEPARTMENTS</span>
            <h2 className="font-sans font-extrabold text-2xl sm:text-3xl text-slate-950 tracking-tight">Shop by Department</h2>
          </div>
          <Link to="/shop" className="text-sm font-bold text-slate-900 hover:text-blue-600 transition-colors flex items-center gap-1 group">
            Browse All Categories
            <ArrowRight size={16} className="transform group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              to={`/category/${cat.slug}`}
              className="group bg-white rounded-2xl border border-gray-100 p-6 flex flex-col items-center text-center shadow-xs hover:shadow-lg hover:border-blue-100 transition-all duration-300"
            >
              <div className="w-12 h-12 bg-slate-50 group-hover:bg-blue-600 group-hover:text-white text-slate-800 rounded-xl flex items-center justify-center transition-all shadow-inner mb-4">
                <CategoryIcon iconName={cat.icon} />
              </div>
              <h3 className="text-xs font-bold text-slate-900 group-hover:text-blue-700 transition-colors line-clamp-1 leading-snug">
                {cat.name}
              </h3>
              <p className="text-[10px] text-gray-400 font-medium font-mono mt-1">
                {PRODUCTS.filter(p => p.category === cat.id).length} Products
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. Featured Products section */}
      <section className="py-16 bg-slate-50 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-10">
            <div>
              <span className="text-[10px] font-extrabold text-blue-600 font-mono tracking-widest uppercase block mb-1">CURATED IN-STOCK</span>
              <h2 className="font-sans font-extrabold text-2xl sm:text-3xl text-slate-950 tracking-tight">Featured Masterpieces</h2>
            </div>
            <Link to="/shop" className="text-sm font-bold text-slate-900 hover:text-blue-600 transition-colors flex items-center gap-1 group">
              View All Products
              <ArrowRight size={16} className="transform group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Promotional Banner Section */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 text-white rounded-3xl overflow-hidden border border-slate-800 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative p-8 sm:p-12">
          {/* Accent blurs */}
          <div className="absolute top-0 left-0 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl"></div>

          <div className="lg:col-span-7 flex flex-col gap-4 text-left relative z-10">
            <span className="text-[10px] font-bold text-blue-400 font-mono uppercase tracking-widest">LIMITED-TIME EXCLUSIVE OFFER</span>
            <h2 className="font-sans font-extrabold text-3xl sm:text-4xl text-white tracking-tight leading-tight font-display">
              Bespoke Keyboard Perfection <br className="hidden sm:block" />
              Pre-built CNC KeyForge Pro
            </h2>
            <p className="text-xs sm:text-sm text-gray-400 max-w-lg leading-relaxed">
              Experience the thick, creamy acoustic clack of fully lubricated mechanical switches encased in solid CNC-anodized weighted aluminum. Complete gasket mounting system for peak finger luxury.
            </p>
            <div className="flex items-center gap-4 mt-2">
              <div className="flex flex-col">
                <span className="text-[10px] text-gray-400 line-through">Rs. 18,000</span>
                <span className="text-2xl font-extrabold text-white font-mono">Rs. 15,000</span>
              </div>
              <Link
                to="/product/keyforge-mechanical-keyboard"
                className="bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs px-6 py-3 rounded-xl transition-all"
              >
                Secure Yours Now
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 relative z-10 aspect-video rounded-2xl overflow-hidden border border-slate-800 bg-slate-900 shadow-inner flex items-center justify-center">
            <img
              src="https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&q=80"
              alt="KeyForge CNC Keyboard Close-up"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* 5. Best Sellers Section */}
      <section className="py-16 bg-slate-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-10">
            <div>
              <span className="text-[10px] font-extrabold text-blue-600 font-mono tracking-widest uppercase block mb-1">POPULAR WITH TECH LEADERS</span>
              <h2 className="font-sans font-extrabold text-2xl sm:text-3xl text-slate-950 tracking-tight">Best Sellers</h2>
            </div>
            <Link to="/shop?sort=best-sellers" className="text-sm font-bold text-slate-900 hover:text-blue-600 transition-colors flex items-center gap-1 group">
              Browse Best Sellers
              <ArrowRight size={16} className="transform group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bestSellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 6. New Arrivals Section */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-10">
          <div>
            <span className="text-[10px] font-extrabold text-blue-600 font-mono tracking-widest uppercase block mb-1">FRESHLY IMPORTED STOCK</span>
            <h2 className="font-sans font-extrabold text-2xl sm:text-3xl text-slate-950 tracking-tight">New Arrivals</h2>
          </div>
          <Link to="/shop?filter=new" className="text-sm font-bold text-slate-900 hover:text-blue-600 transition-colors flex items-center gap-1 group">
              Browse New Arrivals
              <ArrowRight size={16} className="transform group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* 7. Testimonials */}
        <section className="py-16 bg-slate-950 text-white border-t border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="text-[10px] font-extrabold text-blue-400 font-mono tracking-widest uppercase block mb-1">VERIFIED EXPERIENCES</span>
            <h2 className="font-sans font-extrabold text-2xl sm:text-3xl text-white tracking-tight mb-12">What Our Patrons Say</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-slate-900 border border-slate-800 p-8 rounded-2xl text-left relative flex flex-col justify-between">
                <div>
                  <div className="flex text-blue-500 gap-1 mb-4">
                    <Star size={16} className="fill-current" />
                    <Star size={16} className="fill-current" />
                    <Star size={16} className="fill-current" />
                    <Star size={16} className="fill-current" />
                    <Star size={16} className="fill-current" />
                  </div>
                  <p className="text-xs text-gray-300 italic leading-relaxed">
                    "Bought the AeroBook Pro Carbon. The carbon fiber build is incredibly rigid, laptop is paper thin, and screen contrast is pure eye candy. Highly professional customer care!"
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-800 flex items-center gap-3">
                  <div className="w-9 h-9 bg-slate-800 text-blue-400 rounded-full flex items-center justify-center font-extrabold text-xs">
                    ZH
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white">Zeeshan Haider</h4>
                    <p className="text-[10px] text-gray-500 font-mono">Islamabad, PK</p>
                  </div>
                </div>
              </div>

              <div className="bg-slate-900 border border-slate-800 p-8 rounded-2xl text-left relative flex flex-col justify-between">
                <div>
                  <div className="flex text-blue-500 gap-1 mb-4">
                    <Star size={16} className="fill-current" />
                    <Star size={16} className="fill-current" />
                    <Star size={16} className="fill-current" />
                    <Star size={16} className="fill-current" />
                    <Star size={16} className="fill-current" />
                  </div>
                  <p className="text-xs text-gray-300 italic leading-relaxed">
                    "The KeyForge CNC mechanical keyboard sounds absolutely thick, thocky, and incredible right out of the box. Delivery to Lahore arrived in exactly 48 hours. Best tech store in Pak."
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-800 flex items-center gap-3">
                  <div className="w-9 h-9 bg-slate-800 text-blue-400 rounded-full flex items-center justify-center font-extrabold text-xs">
                    FA
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white">Fatima Alvi</h4>
                    <p className="text-[10px] text-gray-500 font-mono">Lahore, PK</p>
                  </div>
                </div>
              </div>

              <div className="bg-slate-900 border border-slate-800 p-8 rounded-2xl text-left relative flex flex-col justify-between">
                <div>
                  <div className="flex text-blue-500 gap-1 mb-4">
                    <Star size={16} className="fill-current" />
                    <Star size={16} className="fill-current" />
                    <Star size={16} className="fill-current" />
                    <Star size={16} className="fill-current" />
                    <Star size={16} className="fill-current" />
                  </div>
                  <p className="text-xs text-gray-300 italic leading-relaxed">
                    "Outstanding mirrorless camera, original packaging, brand warranty card, and zero custom hurdles. They are truly professional authorized multi-brand dealers."
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-800 flex items-center gap-3">
                  <div className="w-9 h-9 bg-slate-800 text-blue-400 rounded-full flex items-center justify-center font-extrabold text-xs">
                    AK
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white">Adnan Khan</h4>
                    <p className="text-[10px] text-gray-500 font-mono">Karachi, PK</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
    </div>
  );
};
