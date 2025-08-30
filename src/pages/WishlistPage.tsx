import React from 'react';
import { Heart, ShoppingCart } from 'lucide-react';
import { useMarketplace } from '../contexts/MarketplaceContext';
import { useAuth } from '../contexts/AuthContext';
import DesignCard from '../components/DesignCard';
import { Link } from 'react-router-dom';

const WishlistPage: React.FC = () => {
  const { wishlist, designs, addToCart } = useMarketplace();
  const { user } = useAuth();

  const wishlistDesigns = wishlist
    .filter(item => item.userId === user?.id)
    .map(item => designs.find(design => design.id === item.designId))
    .filter(Boolean);

  if (wishlistDesigns.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto p-8">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Heart className="w-12 h-12 text-gray-400" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Your wishlist is empty</h2>
          <p className="text-gray-600 mb-8">Save designs you love to your wishlist for easy access later.</p>
          <Link
            to="/browse"
            className="inline-flex items-center px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
          >
            Browse Designs
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">My Wishlist</h1>
          <p className="text-gray-600">{wishlistDesigns.length} saved {wishlistDesigns.length === 1 ? 'design' : 'designs'}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {wishlistDesigns.map((design) => (
            design && <DesignCard key={design.id} design={design} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default WishlistPage;