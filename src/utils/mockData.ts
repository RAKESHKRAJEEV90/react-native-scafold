/**
 * Mock Data Generator
 *
 * This file provides mock/sample data for when the backend is not available.
 * Perfect for development and learning!
 *
 * Web equivalent: Fixtures or storybook data
 */

import { User, Dashboard, Product, Order } from '@/src/types/models';

export const mockUsers = {
  demo: {
    id: 'user-123',
    email: 'demo@example.com',
    name: 'Demo User',
    avatar: 'https://via.placeholder.com/100?text=Demo',
    createdAt: new Date().toISOString(),
  } as User,
  jane: {
    id: 'user-456',
    email: 'jane@example.com',
    name: 'Jane Doe',
    avatar: 'https://via.placeholder.com/100?text=Jane',
    createdAt: new Date().toISOString(),
  } as User,
};

export const mockDashboard: Dashboard = {
  id: 'dashboard-1',
  userId: 'user-123',
  totalRevenue: 125_450,
  totalOrders: 1_240,
  totalCustomers: 856,
  conversionRate: 3.24,
  lastUpdated: new Date().toISOString(),
};

export const mockProducts: Product[] = [
  {
    id: 'prod-1',
    name: 'Wireless Headphones',
    price: 79.99,
    category: 'Electronics',
    image: 'https://via.placeholder.com/200x200?text=Headphones',
    rating: 4.5,
    inStock: true,
  },
  {
    id: 'prod-2',
    name: 'USB-C Cable',
    price: 12.99,
    category: 'Accessories',
    image: 'https://via.placeholder.com/200x200?text=Cable',
    rating: 4.8,
    inStock: true,
  },
  {
    id: 'prod-3',
    name: 'Phone Case',
    price: 24.99,
    category: 'Accessories',
    image: 'https://via.placeholder.com/200x200?text=Phone+Case',
    rating: 4.2,
    inStock: true,
  },
  {
    id: 'prod-4',
    name: 'Screen Protector',
    price: 9.99,
    category: 'Accessories',
    image: 'https://via.placeholder.com/200x200?text=Protector',
    rating: 4.6,
    inStock: false,
  },
  {
    id: 'prod-5',
    name: 'Portable Charger',
    price: 44.99,
    category: 'Electronics',
    image: 'https://via.placeholder.com/200x200?text=Charger',
    rating: 4.7,
    inStock: true,
  },
];

export const mockOrders: Order[] = [
  {
    id: 'order-1',
    userId: 'user-123',
    productId: 'prod-1',
    quantity: 1,
    totalPrice: 79.99,
    status: 'completed',
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'order-2',
    userId: 'user-123',
    productId: 'prod-2',
    quantity: 2,
    totalPrice: 25.98,
    status: 'completed',
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'order-3',
    userId: 'user-123',
    productId: 'prod-3',
    quantity: 1,
    totalPrice: 24.99,
    status: 'pending',
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'order-4',
    userId: 'user-123',
    productId: 'prod-5',
    quantity: 1,
    totalPrice: 44.99,
    status: 'completed',
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

/**
 * Simulate API delay
 * Remove this when connecting to real backend
 */
export const simulateNetworkDelay = (ms: number = 800): Promise<void> => {
  return new Promise((resolve) => setTimeout(resolve, ms));
};

/**
 * Mock credentials for testing
 * You can use these to log in during development
 */
export const mockCredentials = {
  email: 'demo@example.com',
  password: 'demo123',
};

export const mockRegisterCredentials = {
  email: 'newuser@example.com',
  password: 'password123',
  name: 'New User',
};
