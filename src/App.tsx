import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { MarketplaceProvider } from './contexts/MarketplaceContext';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import BrowsePage from './pages/BrowsePage';
import AuthPage from './pages/AuthPage';
import DesignDetailPage from './pages/DesignDetailPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import OrderHistoryPage from './pages/OrderHistoryPage';
import WishlistPage from './pages/WishlistPage';
import ProfilePage from './pages/ProfilePage';
import SellerDashboard from './pages/SellerDashboard';
import AdminDashboard from './pages/AdminDashboard';

// Initialize demo users if they don't exist
const initializeDemoUsers = () => {
  const existingUsers = localStorage.getItem('users');
  if (!existingUsers) {
    const demoUsers = [
      {
        id: 'buyer1',
        email: 'buyer@demo.com',
        name: 'John Buyer',
        role: 'buyer',
        createdAt: '2024-01-01T00:00:00Z',
        isVerified: true,
        bio: 'Design enthusiast looking for unique artwork for my projects.'
      },
      {
        id: 'seller1',
        email: 'seller@demo.com',
        name: 'Alex Chen',
        role: 'seller',
        createdAt: '2024-01-01T00:00:00Z',
        isVerified: true,
        bio: 'Digital artist specializing in modern abstract designs and illustrations.'
      },
      {
        id: 'admin1',
        email: 'admin@demo.com',
        name: 'Admin User',
        role: 'admin',
        createdAt: '2024-01-01T00:00:00Z',
        isVerified: true,
        bio: 'Platform administrator ensuring quality and managing the marketplace.'
      }
    ];
    localStorage.setItem('users', JSON.stringify(demoUsers));
  }
};

function App() {
  useEffect(() => {
    initializeDemoUsers();
  }, []);

  return (
    <AuthProvider>
      <MarketplaceProvider>
        <Router>
          <div className="min-h-screen bg-gray-50">
            <Header />
            <main>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/browse" element={<BrowsePage />} />
                <Route path="/search" element={<BrowsePage />} />
                <Route path="/login" element={<AuthPage mode="login" />} />
                <Route path="/register" element={<AuthPage mode="register" />} />
                <Route path="/design/:id" element={<DesignDetailPage />} />
                <Route path="/cart" element={<CartPage />} />
                <Route path="/checkout" element={<CheckoutPage />} />
                <Route path="/orders" element={<OrderHistoryPage />} />
                <Route path="/wishlist" element={<WishlistPage />} />
                <Route path="/profile" element={<ProfilePage />} />
                <Route path="/seller/dashboard" element={<SellerDashboard />} />
                <Route path="/admin" element={<AdminDashboard />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </main>
          </div>
        </Router>
      </MarketplaceProvider>
    </AuthProvider>
  );
}

export default App;