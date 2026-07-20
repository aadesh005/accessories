import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { PRODUCTS, CATEGORIES } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { 
  Filter, 
  SlidersHorizontal, 
  Search, 
  ChevronRight, 
  X,
  Star,
  RefreshCw
} from 'lucide-react';

const ITEMS_PER_PAGE = 8;

export const Shop: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  // Search, sorting, and filter states
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedBadge, setSelectedBadge] = useState<string>('all');
  const [maxPrice, setMaxPrice] = useState<number>(500000);
  const [minRating, setMinRating] = useState<number>(0);
  const [sortBy, setSortBy] = useState<string>('featured');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState<boolean>(false);

  // Sync states with search parameters on mount or query change
  useEffect(() => {
    const search = searchParams.get('search');
    if (search) setSearchQuery(search);

    const category = searchParams.get('category');
    if (category) {
      setSelectedCategory(category);
    } else {
      setSelectedCategory('all');
    }

    const sort = searchParams.get('sort');
    if (sort) setSortBy(sort);

    const filter = searchParams.get('filter');
    if (filter === 'new') setSelectedBadge('New');
    if (filter === 'sale') setSelectedBadge('Sale');

    setCurrentPage(1); // Reset page on filter sync
  }, [searchParams]);

  // Reset all filters
  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedBadge('all');
    setMaxPrice(500000);
    setMinRating(0);
    setSortBy('featured');
    setCurrentPage(1);
    setSearchParams({});
  };

  // Filtered and sorted products calculation
  const filteredProducts = useMemo(() => {
    let result = [...PRODUCTS];

    // Search query filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      result = result.filter(
        (p) => 
          p.name.toLowerCase().includes(query) || 
          p.shortDescription.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query)
      );
    }

    // Category filter
    if (selectedCategory !== 'all') {
      result = result.filter((p) => p.category === selectedCategory);
    }

    // Badge filter
    if (selectedBadge !== 'all') {
      result = result.filter((p) => p.badge === selectedBadge);
    }

    // Max Price filter
    result = result.filter((p) => p.price <= maxPrice);

    // Min Rating filter
    result = result.filter((p) => p.rating >= minRating);

    // Sorting logic
    if (sortBy === 'price-low-high') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high-low') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'alphabetical') {
      result.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'best-sellers') {
      result.sort((a, b) => {
        if (a.badge === 'Best Seller' && b.badge !== 'Best Seller') return -1;
        if (a.badge !== 'Best Seller' && b.badge === 'Best Seller') return 1;
        return b.rating - a.rating;
      });
    }

    return result;
  }, [searchQuery, selectedCategory, selectedBadge, maxPrice, minRating, sortBy]);

  // Pagination calculations
  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE) || 1;
  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredProducts.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredProducts, currentPage]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const formatPrice = (price: number) => {
    return `Rs. ${price.toLocaleString()}`;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-1.5 text-xs text-gray-500 font-medium mb-6">
        <Link to="/" className="hover:text-blue-600 transition-colors">Home</Link>
        <ChevronRight size={12} />
        <span className="text-slate-900 font-bold">Catalog</span>
      </nav>

      <div className="flex flex-col lg:flex-row gap-8 items-start">
        {/* DESKTOP FILTER SIDEBAR */}
        <aside className="hidden lg:block w-72 shrink-0 border border-gray-100 bg-white p-6 rounded-2xl shadow-xs sticky top-24">
          <div className="flex items-center justify-between pb-4 border-b border-gray-100 mb-6">
            <h3 className="font-bold text-slate-900 flex items-center gap-2 text-sm uppercase tracking-wider font-mono">
              <Filter size={16} className="text-blue-600" />
              Refine Search
            </h3>
            <button 
              onClick={handleResetFilters}
              className="text-[10px] font-extrabold text-blue-600 hover:text-blue-700 flex items-center gap-1 font-mono transition-colors focus:outline-none"
            >
              <RefreshCw size={10} />
              Reset All
            </button>
          </div>

          {/* Search box inside filter */}
          <div className="mb-6">
            <label className="block text-xs font-bold text-slate-700 mb-2 uppercase tracking-wide">Keywords</label>
            <div className="relative">
              <input
                type="text"
                placeholder="Filter by name..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full bg-slate-50 border border-gray-200 rounded-xl px-4 py-2.5 pl-10 text-xs focus:outline-none focus:border-blue-600 transition-colors"
              />
              <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            </div>
          </div>

          {/* Category Filter */}
          <div className="mb-6">
            <label className="block text-xs font-bold text-slate-700 mb-2 uppercase tracking-wide">Category</label>
            <div className="flex flex-col gap-2">
              <label className="flex items-center gap-2.5 text-xs font-medium text-slate-600 cursor-pointer hover:text-blue-600 transition-colors">
                <input
                  type="radio"
                  name="category"
                  checked={selectedCategory === 'all'}
                  onChange={() => {
                    setSelectedCategory('all');
                    setCurrentPage(1);
                  }}
                  className="rounded-full border-gray-300 text-blue-600 focus:ring-blue-500 accent-blue-600"
                />
                All Categories
              </label>
              {CATEGORIES.map((cat) => (
                <label key={cat.id} className="flex items-center gap-2.5 text-xs font-medium text-slate-600 cursor-pointer hover:text-blue-600 transition-colors">
                  <input
                    type="radio"
                    name="category"
                    checked={selectedCategory === cat.id}
                    onChange={() => {
                      setSelectedCategory(cat.id);
                      setCurrentPage(1);
                    }}
                    className="rounded-full border-gray-300 text-blue-600 focus:ring-blue-500 accent-blue-600"
                  />
                  {cat.name}
                </label>
              ))}
            </div>
          </div>

          {/* Product Badge Filter */}
          <div className="mb-6">
            <label className="block text-xs font-bold text-slate-700 mb-2 uppercase tracking-wide">Collections</label>
            <select
              value={selectedBadge}
              onChange={(e) => {
                setSelectedBadge(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full bg-slate-50 border border-gray-200 rounded-xl px-4 py-2.5 text-xs text-slate-700 focus:outline-none focus:border-blue-600 cursor-pointer"
            >
              <option value="all">All Inventory</option>
              <option value="New">New Arrivals</option>
              <option value="Best Seller">Best Sellers</option>
              <option value="Sale">Discounted Sales</option>
              <option value="Featured">Featured Masterpieces</option>
            </select>
          </div>

          {/* Price Range Filter */}
          <div className="mb-6">
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wide">Max Price</label>
              <span className="text-xs font-bold font-mono text-blue-600">{formatPrice(maxPrice)}</span>
            </div>
            <input
              type="range"
              min="10000"
              max="500000"
              step="5000"
              value={maxPrice}
              onChange={(e) => {
                setMaxPrice(parseInt(e.target.value));
                setCurrentPage(1);
              }}
              className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
            <div className="flex justify-between items-center mt-1 text-[10px] font-bold text-gray-400 font-mono">
              <span>Rs. 10,000</span>
              <span>Rs. 500,000</span>
            </div>
          </div>

          {/* Rating filter */}
          <div className="mb-2">
            <label className="block text-xs font-bold text-slate-700 mb-2 uppercase tracking-wide">Minimum Rating</label>
            <div className="flex flex-col gap-2">
              {[0, 4.8, 4.7, 4.5].map((rating) => (
                <label key={rating} className="flex items-center gap-2.5 text-xs font-medium text-slate-600 cursor-pointer hover:text-blue-600 transition-colors">
                  <input
                    type="radio"
                    name="rating"
                    checked={minRating === rating}
                    onChange={() => {
                      setMinRating(rating);
                      setCurrentPage(1);
                    }}
                    className="rounded-full border-gray-300 text-blue-600 focus:ring-blue-500 accent-blue-600"
                  />
                  {rating === 0 ? 'Any Rating' : (
                    <span className="flex items-center gap-1 font-bold">
                      {rating}+ <Star size={12} className="fill-current text-amber-500 inline" />
                    </span>
                  )}
                </label>
              ))}
            </div>
          </div>
        </aside>

        {/* PRODUCTS LIST & HEADER GRID AREA */}
        <div className="flex-1 w-full">
          {/* Shop Control Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white border border-gray-100 rounded-2xl p-5 mb-8 shadow-xs">
            <p className="text-xs font-bold text-slate-500 font-mono">
              SHOWING <span className="text-slate-950 font-extrabold">{filteredProducts.length === 0 ? 0 : (currentPage - 1) * ITEMS_PER_PAGE + 1}</span> TO{' '}
              <span className="text-slate-950 font-extrabold">
                {Math.min(currentPage * ITEMS_PER_PAGE, filteredProducts.length)}
              </span>{' '}
              OF <span className="text-slate-950 font-extrabold">{filteredProducts.length}</span> PREMIUM PRODUCTS
            </p>

            <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
              {/* Mobile Filter Button */}
              <button
                onClick={() => setIsMobileFilterOpen(true)}
                className="flex lg:hidden items-center gap-2 px-4 py-2 border border-gray-200 hover:border-blue-600 text-slate-800 text-xs font-bold rounded-xl bg-slate-50 hover:bg-blue-50/20 transition-all focus:outline-none w-full sm:w-auto justify-center"
              >
                <SlidersHorizontal size={14} />
                Filters
              </button>

              {/* Sort dropdown */}
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <span className="text-xs text-gray-400 font-semibold hidden md:inline">Sort By:</span>
                <select
                  value={sortBy}
                  onChange={(e) => {
                    setSortBy(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="w-full sm:w-auto bg-slate-50 border border-gray-200 rounded-xl px-4 py-2 text-xs text-slate-800 font-bold focus:outline-none focus:border-blue-600 cursor-pointer"
                >
                  <option value="featured">Featured Curated</option>
                  <option value="best-sellers">Popularity / Best Sellers</option>
                  <option value="price-low-high">Price: Low to High</option>
                  <option value="price-high-low">Price: High to Low</option>
                  <option value="rating">Top Customer Rated</option>
                  <option value="alphabetical">Alphabetical A-Z</option>
                </select>
              </div>
            </div>
          </div>

          {/* Empty state */}
          {filteredProducts.length === 0 ? (
            <div className="bg-white border border-gray-100 rounded-3xl p-16 text-center shadow-xs">
              <SlidersHorizontal size={48} className="mx-auto text-gray-300 mb-4 animate-bounce" />
              <h3 className="font-extrabold text-lg text-slate-900">No matching products found</h3>
              <p className="text-xs text-gray-500 max-w-sm mx-auto mt-2 leading-relaxed">
                We couldn't find any electronics matching your criteria. Try loosening up your filters or searching another keyword.
              </p>
              <button
                onClick={handleResetFilters}
                className="mt-6 bg-slate-900 text-white text-xs font-bold px-6 py-3 rounded-xl hover:bg-blue-600 hover:text-white transition-colors focus:outline-none"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            <>
              {/* Product Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {paginatedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              {/* Pagination UI */}
              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-2 mt-12">
                  <button
                    onClick={() => handlePageChange(Math.max(currentPage - 1, 1))}
                    disabled={currentPage === 1}
                    className="p-2 border border-gray-200 rounded-lg hover:border-blue-600 disabled:opacity-40 disabled:hover:border-gray-200 text-xs font-bold font-mono transition-colors focus:outline-none"
                  >
                    PREV
                  </button>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <button
                      key={page}
                      onClick={() => handlePageChange(page)}
                      className={`w-9 h-9 border rounded-lg font-bold font-mono text-xs transition-all focus:outline-none ${
                        currentPage === page
                          ? 'bg-blue-600 border-blue-600 text-white font-extrabold shadow-md shadow-blue-600/10'
                          : 'border-gray-200 hover:border-blue-600 text-slate-700'
                      }`}
                    >
                      {page}
                    </button>
                  ))}
                  <button
                    onClick={() => handlePageChange(Math.min(currentPage + 1, totalPages))}
                    disabled={currentPage === totalPages}
                    className="p-2 border border-gray-200 rounded-lg hover:border-blue-600 disabled:opacity-40 disabled:hover:border-gray-200 text-xs font-bold font-mono transition-colors focus:outline-none"
                  >
                    NEXT
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* MOBILE DRAWER FILTER */}
      {isMobileFilterOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          {/* Backdrop */}
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs" onClick={() => setIsMobileFilterOpen(false)}></div>

          {/* Drawer Panel */}
          <div className="relative ml-auto flex-1 flex flex-col max-w-xs w-full bg-white h-full shadow-2xl p-6 z-50 overflow-y-auto animate-in slide-in-from-right duration-200">
            <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-4">
              <span className="font-extrabold text-sm uppercase tracking-wider font-mono text-slate-900">Filters</span>
              <button
                onClick={() => setIsMobileFilterOpen(false)}
                className="p-1 rounded-full hover:bg-slate-100 text-gray-400"
              >
                <X size={20} />
              </button>
            </div>

            {/* Keyword search */}
            <div className="mb-6">
              <label className="block text-xs font-bold text-slate-700 mb-2 uppercase tracking-wide">Keywords</label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="w-full bg-slate-50 border border-gray-200 rounded-lg px-4 py-2 pl-10 text-xs focus:outline-none"
                />
                <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
              </div>
            </div>

            {/* Category Filter */}
            <div className="mb-6">
              <label className="block text-xs font-bold text-slate-700 mb-2 uppercase tracking-wide">Category</label>
              <div className="flex flex-col gap-2">
                <label className="flex items-center gap-2.5 text-xs font-medium text-slate-600 cursor-pointer">
                  <input
                    type="radio"
                    name="category-mobile"
                    checked={selectedCategory === 'all'}
                    onChange={() => {
                      setSelectedCategory('all');
                      setCurrentPage(1);
                    }}
                    className="accent-blue-600"
                  />
                  All Categories
                </label>
                {CATEGORIES.map((cat) => (
                  <label key={cat.id} className="flex items-center gap-2.5 text-xs font-medium text-slate-600 cursor-pointer">
                    <input
                      type="radio"
                      name="category-mobile"
                      checked={selectedCategory === cat.id}
                      onChange={() => {
                        setSelectedCategory(cat.id);
                        setCurrentPage(1);
                      }}
                      className="accent-blue-600"
                    />
                    {cat.name}
                  </label>
                ))}
              </div>
            </div>

            {/* Badge Filter */}
            <div className="mb-6">
              <label className="block text-xs font-bold text-slate-700 mb-2 uppercase tracking-wide">Collection</label>
              <select
                value={selectedBadge}
                onChange={(e) => {
                  setSelectedBadge(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full bg-slate-50 border border-gray-200 rounded-lg p-2.5 text-xs text-slate-700 focus:border-blue-600"
              >
                <option value="all">All Inventory</option>
                <option value="New">New Arrivals</option>
                <option value="Best Seller">Best Sellers</option>
                <option value="Sale">Discounted Sales</option>
                <option value="Featured">Featured Masterpieces</option>
              </select>
            </div>

            {/* Price Filter */}
            <div className="mb-6">
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wide">Max Price</label>
                <span className="text-xs font-bold font-mono text-blue-600">{formatPrice(maxPrice)}</span>
              </div>
              <input
                type="range"
                min="10000"
                max="500000"
                step="5000"
                value={maxPrice}
                onChange={(e) => {
                  setMaxPrice(parseInt(e.target.value));
                  setCurrentPage(1);
                }}
                className="w-full h-1 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
            </div>

            {/* Rating Filter */}
            <div className="mb-6">
              <label className="block text-xs font-bold text-slate-700 mb-2 uppercase tracking-wide">Min Rating</label>
              <div className="flex flex-col gap-2">
                {[0, 4.8, 4.7, 4.5].map((rating) => (
                  <label key={rating} className="flex items-center gap-2.5 text-xs font-medium text-slate-600 cursor-pointer">
                    <input
                      type="radio"
                      name="rating-mobile"
                      checked={minRating === rating}
                      onChange={() => {
                        setMinRating(rating);
                        setCurrentPage(1);
                      }}
                      className="accent-blue-600"
                    />
                    {rating === 0 ? 'Any Rating' : `${rating}+ Stars`}
                  </label>
                ))}
              </div>
            </div>

            <button
              onClick={handleResetFilters}
              className="mt-4 w-full py-3 border border-slate-900 text-slate-900 text-xs font-bold rounded-xl hover:bg-slate-50 transition-colors focus:outline-none"
            >
              Reset Filters
            </button>
            <button
              onClick={() => setIsMobileFilterOpen(false)}
              className="mt-2 w-full py-3 bg-slate-900 text-white text-xs font-bold rounded-xl hover:bg-blue-600 hover:text-white transition-colors focus:outline-none"
            >
              Apply & Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
