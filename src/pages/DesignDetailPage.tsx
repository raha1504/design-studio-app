import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Star, Heart, ShoppingCart, Download, Calendar, Tag, ArrowLeft } from 'lucide-react';
import { useMarketplace } from '../contexts/MarketplaceContext';
import { useAuth } from '../contexts/AuthContext';
import { Design, Review } from '../types';

const DesignDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { designs, addToCart, addToWishlist, removeFromWishlist, wishlist, addReview, reviews } = useMarketplace();
  
  const [design, setDesign] = useState<Design | null>(null);
  const [designReviews, setDesignReviews] = useState<Review[]>([]);
  const [newReview, setNewReview] = useState({ rating: 5, comment: '' });
  const [isReviewSubmitting, setIsReviewSubmitting] = useState(false);

  useEffect(() => {
    if (id) {
      const foundDesign = designs.find(d => d.id === id);
      setDesign(foundDesign || null);
      
      const designReviewsData = reviews.filter(r => r.designId === id);
      setDesignReviews(designReviewsData);
    }
  }, [id, designs, reviews]);

  if (!design) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Design not found</h2>
          <p className="text-gray-600 mb-4">The design you're looking for doesn't exist.</p>
          <button
            onClick={() => navigate('/browse')}
            className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition-colors"
          >
            Back to Browse
          </button>
        </div>
      </div>
    );
  }

  const isInWishlist = wishlist.some(item => item.designId === design.id && item.userId === user?.id);
  const canAddReview = user && user.role === 'buyer' && !designReviews.some(r => r.buyerId === user.id);

  const handleAddToCart = () => {
    addToCart(design);
  };

  const handleToggleWishlist = () => {
    if (!user) return;
    
    if (isInWishlist) {
      removeFromWishlist(design.id);
    } else {
      addToWishlist(design);
    }
  };

  const handleSubmitReview = async () => {
    if (!user || newReview.comment.trim() === '') return;
    
    setIsReviewSubmitting(true);
    addReview(design.id, newReview.rating, newReview.comment.trim());
    setNewReview({ rating: 5, comment: '' });
    setIsReviewSubmitting(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image */}
          <div className="space-y-4">
            <div className="aspect-square bg-white rounded-2xl shadow-lg overflow-hidden">
              <img
                src={design.imageUrl}
                alt={design.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Details */}
          <div className="space-y-6">
            <div>
              <div className="flex items-center space-x-2 mb-2">
                <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full capitalize">
                  {design.category}
                </span>
                <div className="flex items-center space-x-1">
                  <Star className="w-4 h-4 text-yellow-400 fill-current" />
                  <span className="text-sm text-gray-600">{design.rating.toFixed(1)}</span>
                  <span className="text-sm text-gray-400">({design.reviewCount} reviews)</span>
                </div>
              </div>
              <h1 className="text-3xl font-bold text-gray-900 mb-3">{design.title}</h1>
              <p className="text-lg text-gray-600 leading-relaxed">{design.description}</p>
            </div>

            {/* Seller Info */}
            <div className="flex items-center space-x-4 p-4 bg-white rounded-xl border border-gray-200">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
                <span className="text-white font-semibold">
                  {design.sellerName.charAt(0).toUpperCase()}
                </span>
              </div>
              <div>
                <p className="font-semibold text-gray-900">{design.sellerName}</p>
                <p className="text-sm text-gray-600">{design.downloadCount} downloads</p>
              </div>
            </div>

            {/* Tags */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
                <Tag className="w-4 h-4 mr-2" />
                Tags
              </h3>
              <div className="flex flex-wrap gap-2">
                {design.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Meta Info */}
            <div className="flex items-center space-x-6 text-sm text-gray-600">
              <div className="flex items-center space-x-2">
                <Calendar className="w-4 h-4" />
                <span>Added {new Date(design.createdAt).toLocaleDateString()}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Download className="w-4 h-4" />
                <span>{design.downloadCount} downloads</span>
              </div>
            </div>

            {/* Price and Actions */}
            <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <span className="text-3xl font-bold text-gray-900">${design.price}</span>
                  <span className="text-gray-600 ml-2">Digital Download</span>
                </div>
              </div>

              {user && user.role === 'buyer' && (
                <div className="flex flex-col space-y-3">
                  <button
                    onClick={handleAddToCart}
                    className="w-full bg-purple-600 text-white py-3 rounded-lg font-semibold hover:bg-purple-700 transition-colors flex items-center justify-center space-x-2"
                  >
                    <ShoppingCart className="w-5 h-5" />
                    <span>Add to Cart</span>
                  </button>
                  <button
                    onClick={handleToggleWishlist}
                    className={`w-full py-3 rounded-lg font-semibold transition-colors flex items-center justify-center space-x-2 ${
                      isInWishlist
                        ? 'bg-red-50 text-red-600 border border-red-200'
                        : 'bg-gray-50 text-gray-700 border border-gray-300 hover:bg-gray-100'
                    }`}
                  >
                    <Heart className={`w-5 h-5 ${isInWishlist ? 'fill-current' : ''}`} />
                    <span>{isInWishlist ? 'Remove from Wishlist' : 'Add to Wishlist'}</span>
                  </button>
                </div>
              )}

              {!user && (
                <div className="text-center">
                  <p className="text-gray-600 mb-4">Sign in to purchase this design</p>
                  <button
                    onClick={() => navigate('/login')}
                    className="bg-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-purple-700 transition-colors"
                  >
                    Sign In
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Reviews & Ratings</h2>
          
          {/* Add Review */}
          {canAddReview && (
            <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200 mb-8">
              <h3 className="font-semibold text-gray-900 mb-4">Write a Review</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Rating</label>
                  <div className="flex items-center space-x-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        onClick={() => setNewReview({ ...newReview, rating: star })}
                        className="text-2xl transition-colors"
                      >
                        <Star
                          className={`w-6 h-6 ${
                            star <= newReview.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Comment</label>
                  <textarea
                    value={newReview.comment}
                    onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    placeholder="Share your thoughts about this design..."
                  />
                </div>
                <button
                  onClick={handleSubmitReview}
                  disabled={isReviewSubmitting || newReview.comment.trim() === ''}
                  className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  {isReviewSubmitting ? 'Submitting...' : 'Submit Review'}
                </button>
              </div>
            </div>
          )}

          {/* Reviews List */}
          <div className="space-y-4">
            {designReviews.length === 0 ? (
              <div className="text-center py-8 bg-white rounded-2xl border border-gray-200">
                <p className="text-gray-600">No reviews yet. Be the first to review this design!</p>
              </div>
            ) : (
              designReviews.map((review) => (
                <div key={review.id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
                        <span className="text-white font-semibold text-sm">
                          {review.buyerName.charAt(0).toUpperCase()}
                        </span>
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">{review.buyerName}</p>
                        <p className="text-sm text-gray-600">
                          {new Date(review.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className={`w-4 h-4 ${
                            star <= review.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-gray-700 leading-relaxed">{review.comment}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DesignDetailPage;