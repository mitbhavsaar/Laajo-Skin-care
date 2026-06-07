import React, { useState, useContext, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { StoreContext } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';
import { Search, SlidersHorizontal, ArrowUpDown, EyeOff } from 'lucide-react';

export default function Catalog() {
  const { products } = useContext(StoreContext);
  const [searchParams, setSearchParams] = useSearchParams();

  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [maxPrice, setMaxPrice] = useState(1000);
  const [sortBy, setSortBy] = useState('popular');
  const [hideOutOfStock, setHideOutOfStock] = useState(false);

  // Sync Category with search query URL parameters (?category=...)
  useEffect(() => {
    const catParam = searchParams.get('category');
    if (catParam) {
      setSelectedCategory(catParam);
    }
  }, [searchParams]);

  const categories = ['All', 'ACE+', 'Skin Care', 'Hair Care'];

  // Filter Logic
  const filteredProducts = products.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesPrice = p.price <= maxPrice;
    const matchesStock = !hideOutOfStock || p.stock > 0;

    return matchesSearch && matchesCategory && matchesPrice && matchesStock;
  });

  // Sort Logic
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-asc') return a.price - b.price;
    if (sortBy === 'price-desc') return b.price - a.price;
    if (sortBy === 'rating') return b.rating - a.rating;
    return b.reviewsCount - a.reviewsCount; // popular as default
  });

  const handleCategorySelect = (cat) => {
    setSelectedCategory(cat);
    if (cat === 'All') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', cat);
    }
    setSearchParams(searchParams);
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setMaxPrice(1000);
    setSortBy('popular');
    setHideOutOfStock(false);
    searchParams.delete('category');
    setSearchParams(searchParams);
  };

  return (
    <div className="bg-slate-50 min-h-screen text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        {/* Header Title */}
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-teal-950 m-0">Our Wellness Catalog</h1>
          <p className="text-slate-500 text-sm mt-1">Explore our clinical supplements and energy boosters.</p>
        </div>

        {/* Filter Controls Bar */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Sidebar Filters */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 h-fit space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <span className="font-extrabold text-slate-800 flex items-center gap-1.5 text-sm uppercase tracking-wider">
                <SlidersHorizontal size={16} /> Filters
              </span>
              <button
                onClick={handleResetFilters}
                className="text-xs text-teal-600 hover:text-teal-700 font-bold hover:underline"
              >
                Reset All
              </button>
            </div>

            {/* Search Input */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Search Products</label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="e.g. Ashwagandha"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 focus:border-teal-500 focus:outline-none rounded-2xl text-xs"
                />
                <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
              </div>
            </div>

            {/* Category Filter */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">Categories</label>
              <div className="flex flex-col gap-1.5">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => handleCategorySelect(cat)}
                    className={`w-full text-left px-4 py-2.5 rounded-xl text-xs font-semibold transition ${
                      selectedCategory === cat
                        ? 'bg-teal-600 text-white shadow-md shadow-teal-600/10'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-teal-600'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Filter */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs font-bold text-slate-700 uppercase tracking-wider">
                <span>Max Price</span>
                <span className="text-teal-600">₹{maxPrice}</span>
              </div>
              <input
                type="range"
                min="100"
                max="1000"
                step="50"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-teal-600 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-bold">
                <span>₹100</span>
                <span>₹1000</span>
              </div>
            </div>

            {/* In Stock Only Checkbox */}
            <div className="flex items-center gap-2 border-t border-slate-100 pt-4">
              <input
                type="checkbox"
                id="hideOutOfStock"
                checked={hideOutOfStock}
                onChange={(e) => setHideOutOfStock(e.target.checked)}
                className="w-4 h-4 accent-teal-600 border-slate-300 rounded"
              />
              <label htmlFor="hideOutOfStock" className="text-xs font-semibold text-slate-600 cursor-pointer select-none">
                Hide Out of Stock
              </label>
            </div>
          </div>

          {/* Product Grid Area */}
          <div className="lg:col-span-3 space-y-6">
            
            {/* Sorting and Count header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-white border border-slate-200 rounded-3xl px-6 py-4 gap-4">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                Showing {sortedProducts.length} {sortedProducts.length === 1 ? 'Product' : 'Products'}
              </span>

              <div className="flex items-center gap-2 self-stretch sm:self-auto justify-between">
                <span className="text-xs text-slate-500 font-semibold flex items-center gap-1">
                  <ArrowUpDown size={14} /> Sort By
                </span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-slate-50 border border-slate-200 text-xs font-bold text-slate-700 py-2.5 px-4 rounded-xl focus:outline-none focus:border-teal-500"
                >
                  <option value="popular">Popularity</option>
                  <option value="rating">Average Rating</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </div>
            </div>

            {/* Grid */}
            {sortedProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {sortedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="bg-white border border-slate-200 rounded-3xl p-16 text-center space-y-4">
                <div className="w-16 h-16 bg-teal-50 text-teal-600 rounded-full flex items-center justify-center mx-auto">
                  <EyeOff size={32} />
                </div>
                <h3 className="text-xl font-bold text-teal-950 m-0">No Products Found</h3>
                <p className="text-slate-500 text-sm max-w-sm mx-auto">
                  Try adjusting your search criteria or resetting filters to browse our standard products.
                </p>
                <button
                  onClick={handleResetFilters}
                  className="px-6 py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-xl text-xs transition"
                >
                  Clear All Filters
                </button>
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
