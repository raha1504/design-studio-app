import React from 'react';
import { ArrowRight, Palette, Users, Star, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useMarketplace } from '../contexts/MarketplaceContext';
import DesignCard from '../components/DesignCard';

const HomePage: React.FC = () => {
  const { designs } = useMarketplace();

  const trendingDesigns = designs
    .sort((a, b) => b.downloadCount - a.downloadCount)
    .slice(0, 4);

  const newArrivals = designs
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 4);

  const categories = [
    { name: 'Posters', value: 'poster', icon: '🎨', count: designs.filter(d => d.category === 'poster').length },
    { name: 'Logos', value: 'logo', icon: '🏷️', count: designs.filter(d => d.category === 'logo').length },
    { name: 'Drawings', value: 'drawing', icon: '✏️', count: designs.filter(d => d.category === 'drawing').length },
    { name: 'Paintings', value: 'painting', icon: '🖼️', count: designs.filter(d => d.category === 'painting').length }
  ];

  const stats = [
    { label: 'Creative Professionals', value: '5,000+', icon: Users },
    { label: 'Digital Designs', value: '50,000+', icon: Palette },
    { label: 'Customer Rating', value: '4.9/5', icon: Star },
    { label: 'Monthly Downloads', value: '100K+', icon: TrendingUp }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-purple-900 via-purple-800 to-blue-800 text-white">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="max-w-3xl">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight">
              Discover Unique
              <span className="bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent block">
                Digital Artwork
              </span>
            </h1>
            <p className="text-xl text-purple-100 mb-8 leading-relaxed">
              Connect with talented artists and find the perfect digital designs for your projects. 
              From logos to illustrations, discover creativity that inspires.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <Link
                to="/browse"
                className="inline-flex items-center justify-center px-8 py-4 bg-white text-purple-900 rounded-xl font-semibold hover:bg-gray-100 transition-colors group"
              >
                Start Browsing
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/register"
                className="inline-flex items-center justify-center px-8 py-4 border-2 border-white text-white rounded-xl font-semibold hover:bg-white hover:text-purple-900 transition-colors"
              >
                Join as Seller
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-purple-100 rounded-xl mb-4">
                  <stat.icon className="w-6 h-6 text-purple-600" />
                </div>
                <div className="text-2xl lg:text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Browse by Category</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Explore our diverse collection of digital artwork across various categories
            </p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category) => (
              <Link
                key={category.value}
                to={`/browse?category=${category.value}`}
                className="group bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100"
              >
                <div className="text-4xl mb-4">{category.icon}</div>
                <h3 className="font-semibold text-gray-900 mb-2">{category.name}</h3>
                <p className="text-sm text-gray-600 mb-4">{category.count} designs</p>
                <div className="flex items-center text-purple-600 font-medium group-hover:translate-x-1 transition-transform">
                  Explore
                  <ArrowRight className="ml-1 w-4 h-4" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Trending Designs */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Trending Designs</h2>
              <p className="text-gray-600">Most popular designs this week</p>
            </div>
            <Link to="/browse" className="text-purple-600 hover:text-purple-700 font-medium">
              View All
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {trendingDesigns.map((design) => (
              <DesignCard key={design.id} design={design} />
            ))}
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">New Arrivals</h2>
              <p className="text-gray-600">Fresh designs from our creative community</p>
            </div>
            <Link to="/browse" className="text-purple-600 hover:text-purple-700 font-medium">
              View All
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {newArrivals.map((design) => (
              <DesignCard key={design.id} design={design} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-purple-600 to-blue-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">Ready to Start Creating?</h2>
          <p className="text-xl mb-8 text-purple-100">
            Join thousands of creative professionals selling their artwork on our platform
          </p>
          <Link
            to="/register"
            className="inline-flex items-center px-8 py-4 bg-white text-purple-600 rounded-xl font-semibold hover:bg-gray-100 transition-colors"
          >
            Become a Seller
            <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage;