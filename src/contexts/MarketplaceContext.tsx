import React, { createContext, useContext, useState, useEffect } from 'react';
import { Design, CartItem, Order, Review, WishlistItem } from '../types';
import { useAuth } from './AuthContext';

interface MarketplaceContextType {
  designs: Design[];
  cart: CartItem[];
  orders: Order[];
  reviews: Review[];
  wishlist: WishlistItem[];
  addToCart: (design: Design) => void;
  removeFromCart: (designId: string) => void;
  clearCart: () => void;
  addToWishlist: (design: Design) => void;
  removeFromWishlist: (designId: string) => void;
  createOrder: (items: CartItem[], total: number) => string;
  addReview: (designId: string, rating: number, comment: string) => void;
  uploadDesign: (design: Omit<Design, 'id' | 'sellerId' | 'sellerName' | 'sellerAvatar' | 'createdAt' | 'downloadCount' | 'rating' | 'reviewCount'>) => void;
  getDesignsByCategory: (category: string) => Design[];
  searchDesigns: (query: string) => Design[];
  filterDesigns: (minPrice: number, maxPrice: number, category?: string) => Design[];
}

const MarketplaceContext = createContext<MarketplaceContextType | undefined>(undefined);

export const useMarketplace = () => {
  const context = useContext(MarketplaceContext);
  if (!context) {
    throw new Error('useMarketplace must be used within a MarketplaceProvider');
  }
  return context;
};

export const MarketplaceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const [designs, setDesigns] = useState<Design[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [wishlist, setWishlist] = useState<WishlistItem[]>([]);

  useEffect(() => {
    const storedDesigns = localStorage.getItem('designs');
    if (storedDesigns) {
      setDesigns(JSON.parse(storedDesigns));
    } else {
      initializeMockData();
    }

    const storedCart = localStorage.getItem('cart');
    if (storedCart) {
      setCart(JSON.parse(storedCart));
    }

    const storedOrders = localStorage.getItem('orders');
    if (storedOrders) {
      setOrders(JSON.parse(storedOrders));
    }

    const storedReviews = localStorage.getItem('reviews');
    if (storedReviews) {
      setReviews(JSON.parse(storedReviews));
    }

    const storedWishlist = localStorage.getItem('wishlist');
    if (storedWishlist) {
      setWishlist(JSON.parse(storedWishlist));
    }
  }, []);

  const initializeMockData = () => {
    const mockDesigns: Design[] = [
      {
        id: '1',
        title: 'Abstract Geometric Poster',
        description: 'Modern minimalist poster with bold geometric shapes and vibrant colors perfect for contemporary spaces.',
        price: 25,
        category: 'poster',
        tags: ['abstract', 'geometric', 'modern', 'minimalist', 'colorful'],
        imageUrl: 'https://images.pexels.com/photos/1839919/pexels-photo-1839919.jpeg?auto=compress&cs=tinysrgb&w=800',
        sellerId: 'seller1',
        sellerName: 'Alex Chen',
        createdAt: '2024-01-15T10:30:00Z',
        downloadCount: 145,
        rating: 4.8,
        reviewCount: 23
      },
      {
        id: '2',
        title: 'Vintage Logo Design',
        description: 'Classic vintage-style logo perfect for artisanal brands and boutique businesses.',
        price: 75,
        category: 'logo',
        tags: ['vintage', 'classic', 'retro', 'brand', 'identity'],
        imageUrl: 'https://images.pexels.com/photos/6980576/pexels-photo-6980576.jpeg?auto=compress&cs=tinysrgb&w=800',
        sellerId: 'seller2',
        sellerName: 'Maria Santos',
        createdAt: '2024-01-14T14:20:00Z',
        downloadCount: 89,
        rating: 4.9,
        reviewCount: 18
      },
      {
        id: '3',
        title: 'Watercolor Landscape',
        description: 'Beautiful hand-painted watercolor landscape featuring serene mountain views and flowing rivers.',
        price: 45,
        category: 'painting',
        tags: ['watercolor', 'landscape', 'nature', 'mountains', 'serene'],
        imageUrl: 'https://images.pexels.com/photos/1579708/pexels-photo-1579708.jpeg?auto=compress&cs=tinysrgb&w=800',
        sellerId: 'seller1',
        sellerName: 'Alex Chen',
        createdAt: '2024-01-13T09:15:00Z',
        downloadCount: 67,
        rating: 4.7,
        reviewCount: 12
      },
      {
        id: '4',
        title: 'Modern Character Illustration',
        description: 'Contemporary digital character illustration with bold colors and dynamic composition.',
        price: 35,
        category: 'drawing',
        tags: ['character', 'illustration', 'digital', 'modern', 'vibrant'],
        imageUrl: 'https://images.pexels.com/photos/3004909/pexels-photo-3004909.jpeg?auto=compress&cs=tinysrgb&w=800',
        sellerId: 'seller3',
        sellerName: 'Jordan Kim',
        createdAt: '2024-01-12T16:45:00Z',
        downloadCount: 112,
        rating: 4.6,
        reviewCount: 19
      }
    ];

    setDesigns(mockDesigns);
    localStorage.setItem('designs', JSON.stringify(mockDesigns));
  };

  const addToCart = (design: Design) => {
    const existingItem = cart.find(item => item.designId === design.id);
    if (existingItem) {
      const updatedCart = cart.map(item =>
        item.designId === design.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
      setCart(updatedCart);
      localStorage.setItem('cart', JSON.stringify(updatedCart));
    } else {
      const newCart = [...cart, { designId: design.id, design, quantity: 1 }];
      setCart(newCart);
      localStorage.setItem('cart', JSON.stringify(newCart));
    }
  };

  const removeFromCart = (designId: string) => {
    const updatedCart = cart.filter(item => item.designId !== designId);
    setCart(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
  };

  const clearCart = () => {
    setCart([]);
    localStorage.setItem('cart', JSON.stringify([]));
  };

  const addToWishlist = (design: Design) => {
    if (!user) return;
    
    const existingItem = wishlist.find(item => item.designId === design.id && item.userId === user.id);
    if (!existingItem) {
      const newWishlistItem: WishlistItem = {
        id: crypto.randomUUID(),
        designId: design.id,
        userId: user.id,
        addedAt: new Date().toISOString()
      };
      const updatedWishlist = [...wishlist, newWishlistItem];
      setWishlist(updatedWishlist);
      localStorage.setItem('wishlist', JSON.stringify(updatedWishlist));
    }
  };

  const removeFromWishlist = (designId: string) => {
    if (!user) return;
    
    const updatedWishlist = wishlist.filter(item => !(item.designId === designId && item.userId === user.id));
    setWishlist(updatedWishlist);
    localStorage.setItem('wishlist', JSON.stringify(updatedWishlist));
  };

  const createOrder = (items: CartItem[], total: number): string => {
    if (!user) return '';

    const newOrder: Order = {
      id: crypto.randomUUID(),
      buyerId: user.id,
      items,
      total,
      status: 'completed',
      createdAt: new Date().toISOString(),
      paymentMethod: 'Credit Card'
    };

    const updatedOrders = [...orders, newOrder];
    setOrders(updatedOrders);
    localStorage.setItem('orders', JSON.stringify(updatedOrders));

    // Update download counts
    const updatedDesigns = designs.map(design => {
      const item = items.find(i => i.designId === design.id);
      if (item) {
        return { ...design, downloadCount: design.downloadCount + item.quantity };
      }
      return design;
    });
    setDesigns(updatedDesigns);
    localStorage.setItem('designs', JSON.stringify(updatedDesigns));

    return newOrder.id;
  };

  const addReview = (designId: string, rating: number, comment: string) => {
    if (!user) return;

    const newReview: Review = {
      id: crypto.randomUUID(),
      designId,
      buyerId: user.id,
      buyerName: user.name,
      rating,
      comment,
      createdAt: new Date().toISOString()
    };

    const updatedReviews = [...reviews, newReview];
    setReviews(updatedReviews);
    localStorage.setItem('reviews', JSON.stringify(updatedReviews));

    // Update design rating
    const designReviews = updatedReviews.filter(r => r.designId === designId);
    const avgRating = designReviews.reduce((sum, r) => sum + r.rating, 0) / designReviews.length;
    
    const updatedDesigns = designs.map(design =>
      design.id === designId
        ? { ...design, rating: avgRating, reviewCount: designReviews.length }
        : design
    );
    setDesigns(updatedDesigns);
    localStorage.setItem('designs', JSON.stringify(updatedDesigns));
  };

  const uploadDesign = (designData: Omit<Design, 'id' | 'sellerId' | 'sellerName' | 'sellerAvatar' | 'createdAt' | 'downloadCount' | 'rating' | 'reviewCount'>) => {
    if (!user || user.role !== 'seller') return;

    const newDesign: Design = {
      ...designData,
      id: crypto.randomUUID(),
      sellerId: user.id,
      sellerName: user.name,
      sellerAvatar: user.avatar,
      createdAt: new Date().toISOString(),
      downloadCount: 0,
      rating: 0,
      reviewCount: 0
    };

    const updatedDesigns = [...designs, newDesign];
    setDesigns(updatedDesigns);
    localStorage.setItem('designs', JSON.stringify(updatedDesigns));
  };

  const getDesignsByCategory = (category: string) => {
    return designs.filter(design => design.category === category);
  };

  const searchDesigns = (query: string) => {
    const lowercaseQuery = query.toLowerCase();
    return designs.filter(design =>
      design.title.toLowerCase().includes(lowercaseQuery) ||
      design.description.toLowerCase().includes(lowercaseQuery) ||
      design.tags.some(tag => tag.toLowerCase().includes(lowercaseQuery))
    );
  };

  const filterDesigns = (minPrice: number, maxPrice: number, category?: string) => {
    return designs.filter(design => {
      const priceInRange = design.price >= minPrice && design.price <= maxPrice;
      const categoryMatch = !category || design.category === category;
      return priceInRange && categoryMatch;
    });
  };

  return (
    <MarketplaceContext.Provider value={{
      designs,
      cart,
      orders,
      reviews,
      wishlist,
      addToCart,
      removeFromCart,
      clearCart,
      addToWishlist,
      removeFromWishlist,
      createOrder,
      addReview,
      uploadDesign,
      getDesignsByCategory,
      searchDesigns,
      filterDesigns
    }}>
      {children}
    </MarketplaceContext.Provider>
  );
};