/**
 * API Service Layer
 *
 * This is where all API calls are made. It's a single source of truth for your backend communication.
 * Includes automatic fallback to mock data if backend is unavailable.
 *
 * Web equivalent: API client (like axios instance, fetch wrapper)
 * Benefits:
 * - Centralized API calls
 * - Easy to switch between real and mock data
 * - Consistent error handling
 * - Type-safe responses
 */

import {
  LoginRequest,
  RegisterRequest,
  AuthResponse,
  User,
  Dashboard,
  Product,
  Order,
  ApiResponse,
  PaginatedResponse,
} from '@/src/types/models';
import {
  mockUsers,
  mockDashboard,
  mockProducts,
  mockOrders,
  simulateNetworkDelay,
  mockCredentials,
  mockRegisterCredentials,
} from '@/src/utils/mockData';

const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:3000/api';
const USE_MOCK_DATA = !process.env.EXPO_PUBLIC_API_URL; // Use mock data if no API URL

class ApiService {
  private token: string | null = null;

  /**
   * Set authentication token
   * Call this after login/registration
   */
  setToken(token: string | null) {
    this.token = token;
  }

  /**
   * Make API request with error handling
   *
   * This is a wrapper around fetch that:
   * - Adds auth headers
   * - Handles errors consistently
   * - Falls back to mock data if needed
   */
  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    try {
      const headers = {
        'Content-Type': 'application/json',
        ...(this.token && { Authorization: `Bearer ${this.token}` }),
        ...options.headers,
      };

      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        ...options,
        headers,
      });

      if (!response.ok) {
        throw new Error(`API Error: ${response.status} ${response.statusText}`);
      }

      const data = await response.json();
      return {
        success: true,
        data,
      };
    } catch (error) {
      console.error(`API request failed for ${endpoint}:`, error);

      // Fallback to mock data
      if (USE_MOCK_DATA) {
        console.warn('Using mock data due to API unavailability');
        return {
          success: true,
          data: undefined,
        };
      }

      return {
        success: false,
        error: {
          code: 'API_ERROR',
          message: error instanceof Error ? error.message : 'Unknown error',
        },
      };
    }
  }

  // ==================== Authentication ====================

  /**
   * Login with email and password
   *
   * In a real app, this would:
   * 1. Send credentials to backend
   * 2. Backend validates and returns token
   * 3. Store token for future requests
   */
  async login(request: LoginRequest): Promise<ApiResponse<AuthResponse>> {
    // Simulate network delay
    await simulateNetworkDelay();

    // Mock implementation - replace with real API call
    if (USE_MOCK_DATA) {
      if (
        request.email === mockCredentials.email &&
        request.password === mockCredentials.password
      ) {
        const token = 'mock-token-' + Date.now();
        this.setToken(token);

        return {
          success: true,
          data: {
            success: true,
            message: 'Login successful',
            user: mockUsers.demo,
            token,
          },
        };
      }

      return {
        success: false,
        error: {
          code: 'INVALID_CREDENTIALS',
          message: 'Invalid email or password. Try demo@example.com / demo123',
        },
      };
    }

    // Real API call
    const response = await this.request<AuthResponse>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(request),
    });

    if (response.success && response.data?.token) {
      this.setToken(response.data.token);
    }

    return response;
  }

  /**
   * Register new user
   */
  async register(request: RegisterRequest): Promise<ApiResponse<AuthResponse>> {
    await simulateNetworkDelay();

    if (USE_MOCK_DATA) {
      const token = 'mock-token-' + Date.now();
      const newUser: User = {
        id: 'user-' + Date.now(),
        email: request.email,
        name: request.name,
        avatar: `https://via.placeholder.com/100?text=${request.name}`,
        createdAt: new Date().toISOString(),
      };

      this.setToken(token);

      return {
        success: true,
        data: {
          success: true,
          message: 'Registration successful',
          user: newUser,
          token,
        },
      };
    }

    return this.request<AuthResponse>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(request),
    });
  }

  /**
   * Logout (clear token)
   */
  async logout(): Promise<ApiResponse<void>> {
    this.setToken(null);

    if (!USE_MOCK_DATA) {
      return this.request('/auth/logout', { method: 'POST' });
    }

    return { success: true };
  }

  // ==================== Dashboard ====================

  /**
   * Fetch dashboard metrics
   */
  async getDashboard(): Promise<ApiResponse<Dashboard>> {
    await simulateNetworkDelay();

    if (USE_MOCK_DATA) {
      return {
        success: true,
        data: mockDashboard,
      };
    }

    return this.request<Dashboard>('/dashboard');
  }

  // ==================== Products ====================

  /**
   * Get all products
   */
  async getProducts(page: number = 1, pageSize: number = 10): Promise<ApiResponse<PaginatedResponse<Product>>> {
    await simulateNetworkDelay();

    if (USE_MOCK_DATA) {
      const start = (page - 1) * pageSize;
      const end = start + pageSize;
      const items = mockProducts.slice(start, end);

      return {
        success: true,
        data: {
          items,
          total: mockProducts.length,
          page,
          pageSize,
          hasMore: end < mockProducts.length,
        },
      };
    }

    return this.request<PaginatedResponse<Product>>(
      `/products?page=${page}&pageSize=${pageSize}`
    );
  }

  /**
   * Get single product
   */
  async getProduct(id: string): Promise<ApiResponse<Product>> {
    await simulateNetworkDelay();

    if (USE_MOCK_DATA) {
      const product = mockProducts.find((p) => p.id === id);
      if (product) {
        return { success: true, data: product };
      }
      return {
        success: false,
        error: {
          code: 'NOT_FOUND',
          message: 'Product not found',
        },
      };
    }

    return this.request<Product>(`/products/${id}`);
  }

  // ==================== Orders ====================

  /**
   * Get user's orders
   */
  async getOrders(page: number = 1, pageSize: number = 10): Promise<ApiResponse<PaginatedResponse<Order>>> {
    await simulateNetworkDelay();

    if (USE_MOCK_DATA) {
      const start = (page - 1) * pageSize;
      const end = start + pageSize;
      const items = mockOrders.slice(start, end);

      return {
        success: true,
        data: {
          items,
          total: mockOrders.length,
          page,
          pageSize,
          hasMore: end < mockOrders.length,
        },
      };
    }

    return this.request<PaginatedResponse<Order>>(
      `/orders?page=${page}&pageSize=${pageSize}`
    );
  }

  /**
   * Get single order
   */
  async getOrder(id: string): Promise<ApiResponse<Order>> {
    await simulateNetworkDelay();

    if (USE_MOCK_DATA) {
      const order = mockOrders.find((o) => o.id === id);
      if (order) {
        return { success: true, data: order };
      }
      return {
        success: false,
        error: {
          code: 'NOT_FOUND',
          message: 'Order not found',
        },
      };
    }

    return this.request<Order>(`/orders/${id}`);
  }

  /**
   * Create new order
   */
  async createOrder(productId: string, quantity: number): Promise<ApiResponse<Order>> {
    await simulateNetworkDelay();

    if (USE_MOCK_DATA) {
      const product = mockProducts.find((p) => p.id === productId);
      if (!product) {
        return {
          success: false,
          error: {
            code: 'PRODUCT_NOT_FOUND',
            message: 'Product not found',
          },
        };
      }

      const newOrder: Order = {
        id: 'order-' + Date.now(),
        userId: mockUsers.demo.id,
        productId,
        quantity,
        totalPrice: product.price * quantity,
        status: 'pending',
        createdAt: new Date().toISOString(),
      };

      return { success: true, data: newOrder };
    }

    return this.request<Order>('/orders', {
      method: 'POST',
      body: JSON.stringify({ productId, quantity }),
    });
  }

  // ==================== User Profile ====================

  /**
   * Get current user profile
   */
  async getCurrentUser(): Promise<ApiResponse<User>> {
    await simulateNetworkDelay();

    if (USE_MOCK_DATA) {
      return {
        success: true,
        data: mockUsers.demo,
      };
    }

    return this.request<User>('/users/me');
  }

  /**
   * Update user profile
   */
  async updateUser(updates: Partial<User>): Promise<ApiResponse<User>> {
    await simulateNetworkDelay();

    if (USE_MOCK_DATA) {
      const updatedUser = { ...mockUsers.demo, ...updates };
      return { success: true, data: updatedUser };
    }

    return this.request<User>('/users/me', {
      method: 'PATCH',
      body: JSON.stringify(updates),
    });
  }
}

// Export singleton instance
export const apiService = new ApiService();

export default apiService;
