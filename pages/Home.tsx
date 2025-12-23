import React, { useState, useMemo, useEffect } from 'react';
import { MOCK_PRODUCTS, CATEGORIES } from '../constants';
import { ProductCard } from '../components/ProductCard';
import { useDebounce } from '../hooks/useDebounce';
import { ChevronLeft, ChevronRight, Sparkles, Zap, Trophy, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

interface HomeProps {
  searchQuery: string;
}

const CAROUSEL_IMAGES = [
  "https://images-na.ssl-images-amazon.com/images/G/01/AmazonExports/Fuji/2020/May/Hero/Fuji_TallHero_45M_v2_1x._CB432458380_.jpg",
  "https://images-na.ssl-images-amazon.com/images/G/01/kindle/journeys/YTNjNzcyNjUt/YTNjNzcyNjUt-ZGY5MGFlYzYt-w1500._CB666114170_.jpg",
  "https://images-na.ssl-images-amazon.com/images/G/01/AmazonExports/Fuji/2021/September/DashboardCards/Fuji_Dash_SmartWatch_1X._SY304_CB639922137_.jpg",
  "https://images-na.ssl-images-amazon.com/images/G/01/AmazonExports/Fuji/2020/May/Hero/Fuji_TallHero_Computers_1x._CB432469755_.jpg"
];

const CATEGORY_TILES = [
  {
    title: "Gaming Accessories",
    link: "electronics",
    items: [
      { name: "Headsets", img: "https://images-na.ssl-images-amazon.com/images/G/01/AmazonExports/Fuji/2021/September/DashboardCards/Fuji_Dash_Fitness_1X._SY304_CB639748186_.jpg" },
      { name: "Keyboards", img: "https://images-na.ssl-images-amazon.com/images/G/01/AmazonExports/Fuji/2021/September/DashboardCards/Fuji_Dash_SmartWatch_1X._SY304_CB639922137_.jpg" },
      { name: "Mice", img: "https://images-na.ssl-images-amazon.com/images/G/01/AmazonExports/Fuji/2021/September/DashboardCards/Fuji_Dash_Laptop_1X._SY304_CB639927359_.jpg" },
      { name: "Chairs", img: "https://images-na.ssl-images-amazon.com/images/G/01/AmazonExports/Fuji/2021/September/DashboardCards/Fuji_Dash_Toys_1X._SY304_CB639759658_.jpg" }
    ]
  },
  {
    title: "Home Decor Under $50",
    link: "electronics",
    items: [
      { name: "Lighting", img: "https://images-na.ssl-images-amazon.com/images/G/01/AmazonExports/Fuji/2021/September/DashboardCards/Fuji_Dash_Home_1X._SY304_CB639762111_.jpg" },
      { name: "Storage", img: "https://images-na.ssl-images-amazon.com/images/G/01/AmazonExports/Fuji/2020/May/Dashboard/Fuji_Dash_HomeBedding_1X._SY304_CB439281335_.jpg" },
      { name: "Kitchen", img: "https://images-na.ssl-images-amazon.com/images/G/01/AmazonExports/Fuji/2021/September/DashboardCards/Fuji_Dash_Kitchen_1X._SY304_CB639749668_.jpg" },
      { name: "Cleaning", img: "https://images-na.ssl-images-amazon.com/images/G/01/AmazonExports/Fuji/2021/September/DashboardCards/Fuji_Dash_PersonalCare_1X._SY304_CB639747124_.jpg" }
    ]
  }
];

export const Home: React.FC<HomeProps> = ({ searchQuery }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 1000]);
  const [sortBy, setSortBy] = useState<string>('featured');
  const [activeSlide, setActiveSlide] = useState(0);

  const debouncedSearch = useDebounce(searchQuery, 300);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % CAROUSEL_IMAGES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const filteredProducts = useMemo(() => {
    let results = MOCK_PRODUCTS.filter((product) => {
      const matchesSearch = product.title.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
                          product.description.toLowerCase().includes(debouncedSearch.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
      const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1];
      return matchesSearch && matchesCategory && matchesPrice;
    });

    if (sortBy === 'price-low') results.sort((a, b) => a.price - b.price);
    if (sortBy === 'price-high') results.sort((a, b) => b.price - a.price);
    if (sortBy === 'rating') results.sort((a, b) => b.rating.rate - a.rating.rate);

    return results;
  }, [debouncedSearch, selectedCategory, priceRange, sortBy]);

  return (
    <div className="bg-[#eaeded] min-h-screen">
      {/* Hero Carousel */}
      {!searchQuery && selectedCategory === 'All' && (
        <div className="relative h-[250px] sm:h-[400px] lg:h-[600px] overflow-hidden">
          <div className="absolute inset-0 flex transition-transform duration-1000 ease-in-out" style={{ transform: `translateX(-${activeSlide * 100}%)` }}>
            {CAROUSEL_IMAGES.map((img, i) => (
              <div key={i} className="w-full h-full shrink-0 relative">
                 <img src={img} className="w-full h-full object-cover" alt={`Hero ${i}`} />
                 <div className="absolute inset-0 bg-black/10"></div>
              </div>
            ))}
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#eaeded] via-transparent to-transparent"></div>
          
          <button 
            onClick={() => setActiveSlide((prev) => (prev - 1 + CAROUSEL_IMAGES.length) % CAROUSEL_IMAGES.length)}
            className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/20 hover:bg-white/40 text-white z-20"
          >
            <ChevronLeft size={32} />
          </button>
          <button 
            onClick={() => setActiveSlide((prev) => (prev + 1) % CAROUSEL_IMAGES.length)}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/20 hover:bg-white/40 text-white z-20"
          >
            <ChevronRight size={32} />
          </button>
        </div>
      )}

      <div className={`max-w-7xl mx-auto px-4 ${!searchQuery && selectedCategory === 'All' ? '-mt-32 sm:-mt-56' : 'pt-6'} relative z-10 pb-12`}>
        
        {/* Amazon Grid Cards */}
        {!searchQuery && selectedCategory === 'All' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {CATEGORY_TILES.map((tile, idx) => (
              <div key={idx} className="bg-white p-5 rounded-sm shadow-sm flex flex-col h-full">
                <h3 className="text-xl font-bold mb-3">{tile.title}</h3>
                <div className="grid grid-cols-2 gap-3 flex-grow">
                  {tile.items.map((item, i) => (
                    <div key={i} className="cursor-pointer group">
                      <div className="h-24 bg-gray-50 flex items-center justify-center overflow-hidden rounded">
                         <img src={item.img} className="w-full h-full object-cover group-hover:scale-110 transition-transform" alt={item.name} />
                      </div>
                      <p className="text-[11px] mt-1 font-medium">{item.name}</p>
                    </div>
                  ))}
                </div>
                <button onClick={() => setSelectedCategory(tile.link)} className="text-blue-600 text-xs mt-4 hover:underline text-left font-bold">See more</button>
              </div>
            ))}

            <div className="bg-white p-5 rounded-sm shadow-sm flex flex-col h-full">
              <h3 className="text-xl font-bold mb-3">AI Magic Studio</h3>
              <div className="flex-grow flex items-center justify-center bg-gradient-to-br from-indigo-50 to-purple-50 rounded-md overflow-hidden p-4 relative group cursor-pointer" onClick={() => window.location.hash = '#/magic-studio'}>
                 <Sparkles className="text-purple-600 absolute top-4 right-4 animate-pulse" size={32} />
                 <div className="text-center space-y-2">
                    <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mx-auto shadow-md border-2 border-purple-100">
                       <img src="https://fakestoreapi.com/img/81QpkIctqPL._AC_SX679_.jpg" className="w-16 h-16 object-contain opacity-40 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <p className="text-xs font-bold text-purple-800">Customized by AI</p>
                    <p className="text-[10px] text-gray-500">Bring your unique ideas to life instantly.</p>
                 </div>
              </div>
              <Link to="/magic-studio" className="text-purple-600 text-xs mt-4 hover:underline font-bold flex items-center gap-1">
                Explore Magic Studio <ChevronRight size={14} />
              </Link>
            </div>

            <div className="bg-white p-5 rounded-sm shadow-sm flex flex-col">
              <h3 className="text-xl font-bold mb-3">Sign in for personalized picks</h3>
              <div className="flex-grow flex flex-col justify-center gap-4">
                 <Link to="/login" className="w-full amazon-yellow amazon-yellow-hover py-2 rounded-md font-bold text-center block shadow-sm text-sm">Sign in securely</Link>
                 <div className="p-3 bg-blue-50 rounded border border-blue-100">
                    <p className="text-xs font-medium">New customer? <Link to="/login" className="text-blue-600 hover:underline">Start here</Link></p>
                 </div>
              </div>
              <div className="mt-6 pt-6 border-t">
                 <img src="https://images-na.ssl-images-amazon.com/images/G/01/AmazonExports/Fuji/2020/May/Dashboard/Fuji_Dash_Returns_1x._SY304_CB432774714_.jpg" className="w-full rounded h-20 object-cover" />
              </div>
            </div>
          </div>
        )}

        {/* Top Horizontal Strip: Flash Deals */}
        {!searchQuery && selectedCategory === 'All' && (
          <div className="bg-white p-4 rounded-sm shadow-sm mb-8 overflow-hidden">
             <div className="flex items-center gap-2 mb-4">
                <Trophy className="text-amazon-yellow" size={24} />
                <h3 className="text-xl font-bold">Top Flash Deals</h3>
                <span className="text-xs text-red-600 font-bold flex items-center gap-1 ml-4 bg-red-50 px-2 py-1 rounded">
                   <Clock size={12} /> Ending Soon
                </span>
             </div>
             <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide">
                {MOCK_PRODUCTS.slice(4, 10).map(p => (
                   <Link key={p.id} to={`/product/${p.id}`} className="shrink-0 w-32 group">
                      <div className="h-32 flex items-center justify-center bg-gray-50 p-2 rounded group-hover:shadow-md transition-shadow">
                         <img src={p.image} className="max-h-full max-w-full object-contain" />
                      </div>
                      <p className="text-xs mt-2 font-bold text-red-700">Up to 40% Off</p>
                      <p className="text-[10px] text-gray-500 truncate">{p.title}</p>
                   </Link>
                ))}
             </div>
          </div>
        )}

        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar Filters */}
          <aside className="w-full md:w-64 space-y-6 shrink-0">
            <div className="bg-white p-4 rounded-sm shadow-sm border border-gray-100">
              <h2 className="font-bold mb-4 flex items-center gap-2 uppercase text-[10px] tracking-[2px] text-gray-400">
                Shop by Department
              </h2>
              
              <div className="flex flex-wrap md:flex-col gap-1">
                <button
                  onClick={() => setSelectedCategory('All')}
                  className={`text-sm text-left px-3 py-2 rounded transition-colors ${selectedCategory === 'All' ? 'font-bold bg-gray-100 border-l-4 border-amazon-yellow' : 'hover:bg-gray-50'}`}
                >
                  All Departments
                </button>
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`text-sm text-left px-3 py-2 rounded transition-colors capitalize ${selectedCategory === cat ? 'font-bold bg-gray-100 border-l-4 border-amazon-yellow' : 'hover:bg-gray-50'}`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="mt-8 border-t pt-6">
                <h3 className="text-[10px] font-bold mb-4 uppercase tracking-[2px] text-gray-400">Price Filter</h3>
                <input
                  type="range"
                  min="0"
                  max="1000"
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                  className="w-full accent-amazon-yellow"
                />
                <div className="flex justify-between text-xs mt-2 font-bold text-gray-600">
                  <span>$0</span>
                  <span>Up to ${priceRange[1]}</span>
                </div>
              </div>
            </div>

            <div className="hidden md:block">
               <img src="https://images-na.ssl-images-amazon.com/images/G/01/AmazonExports/Fuji/2021/September/DashboardCards/Fuji_Dash_PersonalCare_1X._SY304_CB639747124_.jpg" className="w-full rounded shadow-sm" alt="Ad" />
            </div>
          </aside>

          {/* Product Grid */}
          <main className="flex-grow">
            <div className="bg-white p-4 rounded-sm shadow-sm border mb-6 flex flex-col sm:flex-row justify-between items-center gap-4">
              <div className="text-sm font-medium flex items-center gap-2">
                 <Zap size={16} className="text-amazon-yellow" />
                 <span>Showing {filteredProducts.length} curated results</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Sort:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="text-xs p-2 border rounded-sm bg-gray-50 outline-none cursor-pointer hover:bg-white transition-colors font-bold"
                >
                  <option value="featured">Featured Picks</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                </select>
              </div>
            </div>

            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-24 bg-white rounded-sm shadow-sm border">
                <h2 className="text-2xl font-bold text-gray-300 mb-2">No results for "{debouncedSearch}"</h2>
                <p className="text-gray-500 mb-6">Try different keywords or filters.</p>
                <button 
                  onClick={() => {setSelectedCategory('All'); setPriceRange([0, 1000]);}}
                  className="px-6 py-2 bg-[#131921] text-white hover:bg-black rounded-md text-sm font-bold shadow-md transition-all"
                >
                  Clear all filters
                </button>
              </div>
            )}
            
            {/* Mid-Grid Banner */}
            {!searchQuery && (
               <div className="mt-12 bg-white p-6 rounded-sm shadow-sm border border-gray-100 flex flex-col md:flex-row items-center gap-8">
                  <div className="flex-grow space-y-2 text-center md:text-left">
                     <h3 className="text-2xl font-black text-gray-800">Experience the Magic</h3>
                     <p className="text-gray-600">Our AI engine can create high-fidelity product concepts just for you. Add them to your cart and see the future of shopping.</p>
                     <Link to="/magic-studio" className="inline-block amazon-yellow amazon-yellow-hover px-6 py-2 rounded-full font-bold text-sm mt-4 shadow-sm">Try Magic Studio Now</Link>
                  </div>
                  <div className="shrink-0 w-48 h-48 bg-purple-50 rounded-full flex items-center justify-center border-4 border-purple-100">
                     <Sparkles size={64} className="text-purple-600 animate-pulse" />
                  </div>
               </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};