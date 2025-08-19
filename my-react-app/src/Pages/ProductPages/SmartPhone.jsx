import { useState } from 'react';
import { ChevronUp, ChevronDown } from 'lucide-react';

export default function SmartPhone() {
  const [priceFilters, setPriceFilters] = useState({
    under50: false,
    between50And100: false,
    between100And200: false,
    above200: false
  });
  
  const [ratingFilters, setRatingFilters] = useState({
    above4: false,
    above3: false
  });
  
  const [sortBy, setSortBy] = useState('featured');
  const [showConsole, setShowConsole] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  
  const handlePriceFilterChange = (filter) => {
    setPriceFilters({
      ...priceFilters,
      [filter]: !priceFilters[filter]
    });
  };
  
  const handleRatingFilterChange = (filter) => {
    setRatingFilters({
      ...ratingFilters,
      [filter]: !ratingFilters[filter]
    });
  };
  
  const handleSortChange = (e) => {
    setSortBy(e.target.value);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };
  
  // Sample product data
  const products = [
    { id: 10, name: 'Smartphones Item 10', rating: 4.0, price: 139 },
    { id: 11, name: 'Smartphones Item 11', rating: 4.0, price: 149 },
    { id: 12, name: 'Smartphones Item 12', rating: 4.0, price: 159 },
    // Additional products would be added here
  ];
  
  // Render star ratings
  const renderStars = (rating) => {
    return (
      <div className="flex items-center">
        {[...Array(5)].map((_, i) => (
          <span key={i} className="text-yellow-400">
            {i < Math.floor(rating) ? "★" : "☆"}
          </span>
        ))}
        <span className="ml-1 text-gray-600">{rating.toFixed(1)}</span>
      </div>
    );
  };

  const handleApplyFilters = () => {
    // Implementation for filter application would go here
    console.log('Applying filters:', { priceFilters, ratingFilters });
  };

  return (
    <div className="max-w-screen-xl mx-auto px-4">
      {/* Header */}
      <h1 className="text-3xl font-bold mt-4 mb-2">Smartphones</h1>
      
      {/* Breadcrumbs */}
      <nav className="text-sm mb-6">
        <ol className="list-none p-0 flex flex-wrap">
          <li className="flex items-center">
            <a href="#" className="text-gray-500 hover:text-gray-700">Home</a>
            <span className="mx-2 text-gray-500">/</span>
          </li>
          <li className="flex items-center">
            <a href="#" className="text-gray-500 hover:text-gray-700">Electronics</a>
            <span className="mx-2 text-gray-500">/</span>
          </li>
          <li className="text-gray-700">Smartphones</li>
        </ol>
      </nav>
      
      <div className="flex flex-col md:flex-row gap-6">
        {/* Filters Sidebar */}
        <div className="w-full md:w-64 flex-shrink-0">
          <div className="border rounded p-4">
            <h2 className="text-lg font-semibold mb-4">Filters</h2>
            
            {/* Price Range Filter */}
            <div className="mb-4">
              <h3 className="font-medium mb-2">Price Range</h3>
              <div className="space-y-2">
                <label className="flex items-center">
                  <input 
                    type="checkbox" 
                    className="mr-2"
                    checked={priceFilters.under50}
                    onChange={() => handlePriceFilterChange('under50')}
                  />
                  Under Rs50
                </label>
                <label className="flex items-center">
                  <input 
                    type="checkbox" 
                    className="mr-2"
                    checked={priceFilters.between50And100}
                    onChange={() => handlePriceFilterChange('between50And100')}
                  />
                  Rs50 - Rs100
                </label>
                <label className="flex items-center">
                  <input 
                    type="checkbox" 
                    className="mr-2"
                    checked={priceFilters.between100And200}
                    onChange={() => handlePriceFilterChange('between100And200')}
                  />
                  Rs100 - Rs200
                </label>
                <label className="flex items-center">
                  <input 
                    type="checkbox" 
                    className="mr-2"
                    checked={priceFilters.above200}
                    onChange={() => handlePriceFilterChange('above200')}
                  />
                  Rs200+
                </label>
              </div>
            </div>
            
            {/* Rating Filter */}
            <div className="mb-4">
              <h3 className="font-medium mb-2">Rating</h3>
              <div className="space-y-2">
                <label className="flex items-center">
                  <input 
                    type="checkbox" 
                    className="mr-2"
                    checked={ratingFilters.above4}
                    onChange={() => handleRatingFilterChange('above4')}
                  />
                  4★ & above
                </label>
                <label className="flex items-center">
                  <input 
                    type="checkbox" 
                    className="mr-2"
                    checked={ratingFilters.above3}
                    onChange={() => handleRatingFilterChange('above3')}
                  />
                  3★ & above
                </label>
              </div>
            </div>
            
            {/* Apply Filters Button */}
            <button 
              className="w-full bg-gray-900 text-white py-2 rounded mt-4"
              onClick={handleApplyFilters}
            >
              Apply Filters
            </button>
            
            {/* Console Section (Collapsed by default) */}
            <div className="mt-4 border-t pt-3">
              <button 
                className="flex items-center justify-between w-full text-left"
                onClick={() => setShowConsole(!showConsole)}
              >
                <span>Console</span>
                {showConsole ? (
                  <ChevronUp size={16} />
                ) : (
                  <ChevronDown size={16} />
                )}
              </button>
            </div>
          </div>
        </div>
        
        {/* Main Content */}
        <div className="flex-1">
          {/* Top Bar with sorting and product count */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4">
            <div className="text-sm text-gray-600 mb-2 sm:mb-0">
              Showing 1-12 of 24 products
            </div>
            <div className="flex items-center">
              <label className="mr-2">Sort by:</label>
              <select 
                className="border rounded p-1"
                value={sortBy}
                onChange={handleSortChange}
              >
                <option value="featured">Featured</option>
                <option value="price-low-high">Price: Low to High</option>
                <option value="price-high-low">Price: High to Low</option>
                <option value="rating">Rating</option>
              </select>
            </div>
          </div>
          
          {/* Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {products.map(product => (
              <div key={product.id} className="border rounded overflow-hidden">
                {/* Product Image Placeholder */}
                <div className="bg-gray-100 h-48 flex items-center justify-center">
                  <div className="text-gray-400">Product Image</div>
                </div>
                
                {/* Product Info */}
                <div className="p-4">
                  <h3 className="font-medium mb-1">{product.name}</h3>
                  <p className="text-sm text-gray-600 mb-2">Smartphones</p>
                  {renderStars(product.rating)}
                  
                  {/* Price and Add to Cart Button */}
                  <div className="flex items-center justify-between mt-3">
                    <div className="font-bold text-lg">Rs{product.price.toFixed(2)}</div>
                    <button className="bg-gray-900 text-white px-3 py-1 rounded text-sm">
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {/* Pagination */}
          <div className="flex justify-center mt-8">
            <div className="flex border rounded overflow-hidden">
              <button 
                className="px-4 py-2 bg-white hover:bg-gray-100 text-gray-800 border-r"
                onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
              >
                Previous
              </button>
              <button 
                className={`px-4 py-2 Rs{currentPage === 1 ? 'bg-gray-900 text-white' : 'bg-white hover:bg-gray-100 text-gray-800'} border-r`}
                onClick={() => handlePageChange(1)}
              >
                1
              </button>
              <button 
                className={`px-4 py-2 Rs{currentPage === 2 ? 'bg-gray-900 text-white' : 'bg-white hover:bg-gray-100 text-gray-800'} border-r`}
                onClick={() => handlePageChange(2)}
              >
                2
              </button>
              <button 
                className="px-4 py-2 bg-white hover:bg-gray-100 text-gray-800"
                onClick={() => handlePageChange(Math.min(2, currentPage + 1))}
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}