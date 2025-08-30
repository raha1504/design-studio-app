export interface User {
  id: string;
  email: string;
  name: string;
  role: 'buyer' | 'seller' | 'admin';
  avatar?: string;
  bio?: string;
  createdAt: string;
  isVerified: boolean;
}

export interface Design {
  id: string;
  title: string;
  description: string;
  price: number;
  category: 'poster' | 'logo' | 'drawing' | 'painting' | 'other';
  tags: string[];
  imageUrl: string;
  sellerId: string;
  sellerName: string;
  sellerAvatar?: string;
  createdAt: string;
  downloadCount: number;
  rating: number;
  reviewCount: number;
}

export interface CartItem {
  designId: string;
  design: Design;
  quantity: number;
}

export interface Order {
  id: string;
  buyerId: string;
  items: CartItem[];
  total: number;
  status: 'pending' | 'completed' | 'cancelled';
  createdAt: string;
  paymentMethod: string;
}

export interface Review {
  id: string;
  designId: string;
  buyerId: string;
  buyerName: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface WishlistItem {
  id: string;
  designId: string;
  userId: string;
  addedAt: string;
}