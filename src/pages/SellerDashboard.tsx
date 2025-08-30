import React, { useState, useEffect } from 'react';
import { Plus, Upload, DollarSign, Eye, Star, TrendingUp } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useMarketplace } from '../contexts/MarketplaceContext';
import { Design } from '../types';
import DesignCard from '../components/DesignCard';

const SellerDashboard: React.FC = () => {
  const { user } = useAuth();
  const { designs, uploadDesign, orders, reviews } = useMarketplace();
  const [showUploadForm, setShowUploadForm] = useState(false);
  const [uploadData, setUploadData] = useState({
    title: '',
    description: '',
    price: 25,
    category: 'poster' as const,
    tags: [] as string[],
    imageUrl: ''
  });
  const [tagInput, setTagInput] = useState('');

  const myDesigns = designs.filter(d => d.sellerId === user?.id);
  const myOrders = orders.filter(o => o.items.some(item => item.design.sellerId === user?.id));
  const myReviews = reviews.filter(r => myDesigns.some(d => d.id === r.designId));

  const totalRevenue = myOrders.reduce((sum, order) => {
    const relevantItems = order.items.filter(item => item.design.sellerId === user?.id);
    return sum + relevantItems.reduce((itemSum, item) => itemSum + (item.design.price * item.quantity), 0);
  }, 0);

  const totalDownloads = myDesigns.reduce((sum, design) => sum + design.downloadCount, 0);
  const averageRating = myReviews.length > 0 
    ? myReviews.reduce((sum, review) => sum + review.rating, 0) / myReviews.length 
    : 0;

  const stats = [
    { label: 'Total Revenue', value: `$${totalRevenue.toFixed(2)}`, icon: DollarSign, color: 'green' },
    { label: 'Total Downloads', value: totalDownloads.toString(), icon: Eye, color: 'blue' },
    { label: 'Average Rating', value: averageRating.toFixed(1), icon: Star, color: 'yellow' },
    { label: 'Active Designs', value: myDesigns.length.toString(), icon: TrendingUp, color: 'purple' }
  ];

  const handleUploadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (uploadData.tags.length < 3) {
      alert('Please add at least 3 tags');
      return;
    }

    // For demo purposes, use a placeholder image if no URL is provided
    const imageUrl = uploadData.imageUrl || 'https://images.pexels.com/photos/1266808/pexels-photo-1266808.jpeg?auto=compress&cs=tinysrgb&w=800';
    
    uploadDesign({
      ...uploadData,
      imageUrl
    });

    // Reset form
    setUploadData({
      title: '',
      description: '',
      price: 25,
      category: 'poster',
      tags: [],
      imageUrl: ''
    });
    setTagInput('');
    setShowUploadForm(false);
  };

  const handleAddTag = () => {
    if (tagInput.trim() && uploadData.tags.length < 10 && !uploadData.tags.includes(tagInput.trim())) {
      setUploadData({
        ...uploadData,
        tags: [...uploadData.tags, tagInput.trim()]
      });
      setTagInput('');
    }
  };

  const removeTag = (tagToRemove: string) => {
    setUploadData({
      ...uploadData,
      tags: uploadData.tags.filter(tag => tag !== tagToRemove)
    });
  };

  if (user?.role !== 'seller') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Access Denied</h2>
          <p className="text-gray-600">This page is only available for sellers.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Seller Dashboard</h1>
            <p className="text-gray-600">Welcome back, {user?.name}</p>
          </div>
          <button
            onClick={() => setShowUploadForm(true)}
            className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition-colors flex items-center space-x-2"
          >
            <Plus className="w-5 h-5" />
            <span>Upload Design</span>
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                </div>
                <div className={`p-3 rounded-xl bg-${stat.color}-100`}>
                  <stat.icon className={`w-6 h-6 text-${stat.color}-600`} />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* My Designs */}
        <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">My Designs ({myDesigns.length})</h2>
          
          {myDesigns.length === 0 ? (
            <div className="text-center py-16">
              <Upload className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No designs uploaded yet</h3>
              <p className="text-gray-600 mb-6">Start by uploading your first design to the marketplace.</p>
              <button
                onClick={() => setShowUploadForm(true)}
                className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition-colors"
              >
                Upload Your First Design
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {myDesigns.map((design) => (
                <DesignCard key={design.id} design={design} />
              ))}
            </div>
          )}
        </div>

        {/* Upload Modal */}
        {showUploadForm && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Upload New Design</h2>
                
                <form onSubmit={handleUploadSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
                    <input
                      type="text"
                      value={uploadData.title}
                      onChange={(e) => setUploadData({ ...uploadData, title: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      placeholder="Enter design title"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                    <textarea
                      value={uploadData.description}
                      onChange={(e) => setUploadData({ ...uploadData, description: e.target.value })}
                      rows={4}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      placeholder="Describe your design..."
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Price ($)</label>
                      <input
                        type="number"
                        min="1"
                        max="500"
                        value={uploadData.price}
                        onChange={(e) => setUploadData({ ...uploadData, price: Number(e.target.value) })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                      <select
                        value={uploadData.category}
                        onChange={(e) => setUploadData({ ...uploadData, category: e.target.value as any })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        required
                      >
                        <option value="poster">Poster</option>
                        <option value="logo">Logo</option>
                        <option value="drawing">Drawing</option>
                        <option value="painting">Painting</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Image URL (Optional)</label>
                    <input
                      type="url"
                      value={uploadData.imageUrl}
                      onChange={(e) => setUploadData({ ...uploadData, imageUrl: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      placeholder="https://example.com/image.jpg (leave empty for placeholder)"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Tags ({uploadData.tags.length}/10) - Minimum 3 required
                    </label>
                    <div className="flex space-x-2 mb-3">
                      <input
                        type="text"
                        value={tagInput}
                        onChange={(e) => setTagInput(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddTag())}
                        className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        placeholder="Add a tag..."
                      />
                      <button
                        type="button"
                        onClick={handleAddTag}
                        className="bg-gray-600 text-white px-4 py-3 rounded-lg hover:bg-gray-700 transition-colors"
                      >
                        Add
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {uploadData.tags.map((tag, index) => (
                        <span
                          key={index}
                          className="inline-flex items-center px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium cursor-pointer hover:bg-purple-200"
                          onClick={() => removeTag(tag)}
                        >
                          {tag} ×
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex space-x-4">
                    <button
                      type="button"
                      onClick={() => setShowUploadForm(false)}
                      className="flex-1 bg-gray-300 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-400 transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="flex-1 bg-purple-600 text-white py-3 rounded-lg font-semibold hover:bg-purple-700 transition-colors"
                    >
                      Upload Design
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SellerDashboard;