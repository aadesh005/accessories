import React, { useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { PRODUCTS, CATEGORIES } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { ChevronRight, Layers, HelpCircle, Smartphone, Laptop, Headphones, Watch, Camera, Home as HomeIcon, Cpu } from 'lucide-react';

const CategoryIcon: React.FC<{ iconName: string; size?: number }> = ({ iconName, size = 20 }) => {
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

export const CategoryPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();

  const category = useMemo(() => {
    return CATEGORIES.find((cat) => cat.slug === slug);
  }, [slug]);

  const categoryProducts = useMemo(() => {
    if (!category) return [];
    return PRODUCTS.filter((product) => product.category === category.id);
  }, [category]);

  const formatPrice = (price: number) => {
    return `Rs. ${price.toLocaleString()}`;
  };

  if (!category) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <Layers size={48} className="mx-auto text-gray-300 mb-4" />
        <h2 className="font-sans font-extrabold text-2xl text-slate-900">Category Not Found</h2>
        <p className="text-xs text-gray-500 mt-2">The department you are looking for does not exist in our catalog.</p>
        <Link
          to="/shop"
          className="mt-6 inline-block bg-slate-900 text-white text-xs font-bold px-6 py-3 rounded-xl hover:bg-blue-600 hover:text-white transition-colors"
        >
          View All Products
        </Link>
      </div>
    );
  }

  return (
    <div className="w-full">
      {/* Category Banner */}
      <section className="relative bg-slate-950 text-white py-16 lg:py-20 overflow-hidden">
        {/* Background image overlay */}
        <div className="absolute inset-0 z-0 opacity-20">
          <img
            src={category.image}
            alt={category.name}
            className="w-full h-full object-cover filter blur-xs scale-105"
          />
        </div>
        {/* Gradient dark block */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-slate-950 z-0"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Breadcrumbs */}
          <nav className="flex items-center gap-1.5 text-xs text-gray-400 font-medium mb-4">
            <Link to="/" className="hover:text-blue-400 transition-colors">Home</Link>
            <ChevronRight size={10} />
            <Link to="/shop" className="hover:text-blue-400 transition-colors">Catalog</Link>
            <ChevronRight size={10} />
            <span className="text-white font-bold">{category.name}</span>
          </nav>

          <div className="max-w-3xl flex flex-col gap-3">
            <div className="w-10 h-10 bg-blue-600 text-white rounded-xl flex items-center justify-center shadow-md">
              <CategoryIcon iconName={category.icon} />
            </div>
            <h1 className="font-sans font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-white leading-tight">
              {category.name}
            </h1>
            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed max-w-xl">
              {category.description}
            </p>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between pb-4 border-b border-gray-100 mb-8">
          <h2 className="font-sans font-extrabold text-xl text-slate-950 tracking-tight flex items-center gap-2">
            Available Inventory
            <span className="text-xs font-mono font-bold bg-blue-50 text-blue-800 border border-blue-100 px-2 py-0.5 rounded-full">
              {categoryProducts.length} Items
            </span>
          </h2>

          <Link
            to="/shop"
            className="text-xs font-bold text-slate-900 hover:text-blue-600 transition-colors flex items-center gap-1 hover:underline"
          >
            Refine with Filters
            <ChevronRight size={14} />
          </Link>
        </div>

        {categoryProducts.length === 0 ? (
          <div className="bg-white border border-gray-100 rounded-3xl p-16 text-center shadow-xs">
            <Layers size={40} className="mx-auto text-gray-300 mb-4" />
            <h3 className="font-bold text-slate-900">No products found</h3>
            <p className="text-xs text-gray-500 mt-2">There are currently no products listed under this category.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categoryProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
