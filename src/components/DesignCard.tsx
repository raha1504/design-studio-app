import React from 'react';
import { Star, Heart, ShoppingCart } from 'lucide-react';
import { Design } from '../types';
import { useAuth } from '../contexts/AuthContext';
import { useMarketplace } from '../contexts/MarketplaceContext';
import { Link } from 'react-router-dom';

interface DesignCardProps {
  design: Design;
  className?: string;
}

const DesignCard: React.FC<DesignCardProps> = ({ design, className = '' }) => {
  const { user } = useAuth();
  const { addToCart, addToWishlist, removeFromWishlist, wishlist } = useMarketplace();

  const isInWishlist = wishlist.some(item => item.designId === design.id && item.userId === user?.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(design);
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) return;

    if (isInWishlist) {
      removeFromWishlist(design.id);
    } else {
      addToWishlist(design);
    }
  };

  return (
    <Link to={`/design/${design.id}`} className={`group block ${className}`}>
      <div className="bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100">
        {/* Image */}
        <div className="relative aspect-square overflow-hidden bg-gray-100">
          <img
            src={design.imageUrl}
            alt={design.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          
          {/* Overlay Actions */}
          <div className="absolute top-3 right-3 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            {user && (
              <button
                onClick={handleToggleWishlist}
                className={`p-2 rounded-full backdrop-blur-sm transition-colors ${
                  isInWishlist 
                    ? 'bg-red-500 text-white' 
                    : 'bg-white/90 text-gray-700 hover:bg-red-50 hover:text-red-500'
                }`}
              >
                <Heart className={`w-4 h-4 ${isInWishlist ? 'fill-current' : ''}`} />
              </button>
            )}
          </div>

          {/* Quick Add to Cart */}
          {user && user.role === 'buyer' && (
            <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
              <button
                onClick={handleAddToCart}
                className="w-full bg-purple-600 text-white py-2 rounded-lg flex items-center justify-center space-x-2 hover:bg-purple-700 transition-colors"
              >
                <ShoppingCart className="w-4 h-4" />
                <span className="font-medium">Add to Cart</span>
              </button>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-4">
          <h3 className="font-semibold text-gray-900 mb-1 line-clamp-1">{design.title}</h3>
          <p className="text-sm text-gray-600 mb-3 line-clamp-2">{design.description}</p>
          
          {/* Seller Info */}
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-2">
              <div className="w-6 h-6 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
                <span className="text-white text-xs font-medium">
                  {design.sellerName.charAt(0).toUpperCase()}
                </span>
              </div>
              <span className="text-sm text-gray-600">{design.sellerName}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Star className="w-4 h-4 text-yellow-400 fill-current" />
              <span className="text-sm text-gray-600">{design.rating.toFixed(1)}</span>
              <span className="text-sm text-gray-400">({design.reviewCount})</span>
            </div>
          </div>

          {/* Price and Category */}
          <div className="flex items-center justify-between">
            <span className="text-lg font-bold text-gray-900">${design.price}</span>
            <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full capitalize">
              {design.category}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default DesignCard;