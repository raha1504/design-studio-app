import React, { useState, useEffect } from 'react';
import { Filter, Grid, List } from 'lucide-react';
import { useMarketplace } from '../contexts/MarketplaceContext';
import { useSearchParams } from 'react-router-dom';
import DesignCard from '../components/DesignCard';
import FilterSidebar from '../components/FilterSidebar';
import { Design } from '../types';

const BrowsePage: React.FC = () => {
  const { designs, getDesignsByCategory, searchDesigns, filterDesigns } = useMarketplace();
  const [searchParams] = useSearchParams();
  const [filteredDesigns, setFilteredDesigns] = useState<Design[]>(designs);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [priceRange, setPriceRange] = useState({ min: 1, max: 500 });
  const [sortBy, setSortBy] = useState('newest');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  useEffect(() => {
    const category = searchParams.get('category') || '';
    const query = searchParams.get('q') || '';
    
    setSelectedCategory(category);
    
    let results = designs;
    
    if (query) {
      results = searchDesigns(query);
    } else if (category) {
      results = getDesignsByCategory(category);
    }

    results = filterDesigns(priceRange.min, priceRange.max, category || undefined);
    results = sortDesigns(results, sortBy);
    
    setFilteredDesigns(results);
  }, [designs, searchParams, priceRange, sortBy]);

  const sortDesigns = (designsToSort: Design[], sortOption: string) => {
    const sorted = [...designsToSort];
    
    switch (sortOption) {
      case 'newest':
        return sorted.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      case 'oldest':
        return sorted.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
      case 'price-low':
        return sorted.sort((a, b) => a.price - b.price);
      case 'price-high':
        return sorted.sort((a, b) => b.price - a.price);
      case 'popularity':
        return sorted.sort((a, b) => b.downloadCount - a.downloadCount);
      default:
        return sorted;
    }
  };

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    let results = category ? getDesignsByCategory(category) : designs;
    results = filterDesigns(priceRange.min, priceRange.max, category || undefined);
    results = sortDesigns(results, sortBy);
    setFilteredDesigns(results);
  };

  const handlePriceChange = (min: number, max: number) => {
    setPriceRange({ min, max });
  };

  const handleSortChange = (sort: string) => {
    setSortBy(sort);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <div className="lg:w-64 flex-shrink-0">
            <button
              onClick={() => setIsFilterOpen(true)}
              className="md:hidden flex items-center space-x-2 bg-white px-4 py-2 rounded-lg border border-gray-300 mb-4"
            >
              <Filter className="w-4 h-4" />
              <span>Filters</span>
            </button>
            
            <FilterSidebar
              onCategoryChange={handleCategoryChange}
              onPriceChange={handlePriceChange}
              onSortChange={handleSortChange}
              selectedCategory={selectedCategory}
              priceRange={priceRange}
              sortBy={sortBy}
              isOpen={isFilterOpen}
              onClose={() => setIsFilterOpen(false)}
            />
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  {searchParams.get('q') ? `Search Results for "${searchParams.get('q')}"` : 
                   selectedCategory ? `${selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1)}s` :
                   'All Designs'}
                </h1>
                <p className="text-gray-600">{filteredDesigns.length} designs found</p>
              </div>

              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-1 bg-white rounded-lg border border-gray-300">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 rounded-l-lg transition-colors ${
                      viewMode === 'grid' ? 'bg-purple-600 text-white' : 'text-gray-600 hover:text-purple-600'
                    }`}
                  >
                    <Grid className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 rounded-r-lg transition-colors ${
                      viewMode === 'list' ? 'bg-purple-600 text-white' : 'text-gray-600 hover:text-purple-600'
                    }`}
                  >
                    <List className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Results */}
            {filteredDesigns.length === 0 ? (
              <div className="text-center py-16">
                <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Filter className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No designs found</h3>
                <p className="text-gray-600">Try adjusting your filters or search terms.</p>
              </div>
            ) : (
              <div className={
                viewMode === 'grid'
                  ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'
                  : 'space-y-4'
              }>
                {filteredDesigns.map((design) => (
                  <DesignCard
                    key={design.id}
                    design={design}
                    className={viewMode === 'list' ? 'flex' : ''}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BrowsePage;