/**
 * Authentication Context
 *
 * This provides global authentication state to your entire app.
 * Any component can access user info, login status, etc.
 *
 * Web equivalent: Redux store, global state management, or useAuth hook
 *
 * Similar to React Context in web, but designed for authentication flow:
 * - Manages user login/logout
 * - Stores authentication token
 * - Handles loading states
 * - Manages error messages
 */

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, LoginRequest, RegisterRequest } from '@/src/types/models';
import { AuthContextType, AuthState, AuthStatus } from '@/src/types/auth';
import apiService from '@/src/services/api';
import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Create the context
 * Think of this as creating a store for authentication data
 */
const AuthContext = createContext<AuthContextType | undefined>(undefined);

/**
 * Initial auth state
 */
const initialState: AuthState = {
  status: 'idle',
  user: null,
  token: null,
  error: null,
};

/**
 * AuthProvider Component
 *
 * Wrap your entire app with this to provide auth context everywhere
 *
 * Usage in app/_layout.tsx:
 * <AuthProvider>
 *   <RootNavigator />
 * </AuthProvider>
 */
export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>(initialState);

  /**
   * On app startup, try to restore previous session
   * This allows users to stay logged in after closing the app
   */
  useEffect(() => {
    restoreToken();
  }, []);

  /**
   * Restore token from AsyncStorage
   * Called on app startup to check if user is already logged in
   */
  const restoreToken = async () => {
    try {
      setState((s) => ({ ...s, status: 'loading' }));

      const savedToken = await AsyncStorage.getItem('authToken');
      const savedUser = await AsyncStorage.getItem('authUser');

      if (savedToken && savedUser) {
        // Token and user data found, restore the session
        apiService.setToken(savedToken);
        setState({
          status: 'authenticated',
          user: JSON.parse(savedUser),
          token: savedToken,
          error: null,
        });
      } else {
        // No saved session, user needs to login
        setState((s) => ({ ...s, status: 'unauthenticated' }));
      }
    } catch (error) {
      console.error('Error restoring token:', error);
      setState((s) => ({
        ...s,
        status: 'unauthenticated',
        error: 'Failed to restore session',
      }));
    }
  };

  /**
   * Login with email and password
   *
   * Steps:
   * 1. Call API service (real or mock)
   * 2. If successful, save token and user
   * 3. Update state
   * 4. Save to AsyncStorage for persistence
   */
  const login = async (email: string, password: string) => {
    try {
      setState((s) => ({ ...s, status: 'loading', error: null }));

      // Call API
      const response = await apiService.login({ email, password });

      if (!response.success || !response.data?.user) {
        throw new Error(response.error?.message || 'Login failed');
      }

      const { user, token } = response.data;

      // Save to AsyncStorage for persistence
      if (token && user) {
        await AsyncStorage.setItem('authToken', token);
        await AsyncStorage.setItem('authUser', JSON.stringify(user));

        apiService.setToken(token);

        setState({
          status: 'authenticated',
          user,
          token,
          error: null,
        });
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Login failed';
      setState((s) => ({
        ...s,
        status: 'error',
        error: errorMessage,
      }));
      throw error;
    }
  };

  /**
   * Register new user
   *
   * Similar to login but for new account creation
   */
  const register = async (email: string, password: string, name: string) => {
    try {
      setState((s) => ({ ...s, status: 'loading', error: null }));

      const response = await apiService.register({ email, password, name });

      if (!response.success || !response.data?.user) {
        throw new Error(response.error?.message || 'Registration failed');
      }

      const { user, token } = response.data;

      if (token && user) {
        await AsyncStorage.setItem('authToken', token);
        await AsyncStorage.setItem('authUser', JSON.stringify(user));

        apiService.setToken(token);

        setState({
          status: 'authenticated',
          user,
          token,
          error: null,
        });
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Registration failed';
      setState((s) => ({
        ...s,
        status: 'error',
        error: errorMessage,
      }));
      throw error;
    }
  };

  /**
   * Logout
   *
   * Steps:
   * 1. Call API to logout (if needed)
   * 2. Clear stored data
   * 3. Clear token from API service
   * 4. Reset state
   */
  const logout = async () => {
    try {
      setState((s) => ({ ...s, status: 'loading' }));

      // Call API logout endpoint (if you have one)
      await apiService.logout();

      // Clear AsyncStorage
      await AsyncStorage.removeItem('authToken');
      await AsyncStorage.removeItem('authUser');

      // Clear API token
      apiService.setToken(null);

      // Reset state
      setState(initialState);
      setState((s) => ({ ...s, status: 'unauthenticated' }));
    } catch (error) {
      console.error('Logout error:', error);
      // Still clear local state even if API call fails
      await AsyncStorage.removeItem('authToken');
      await AsyncStorage.removeItem('authUser');
      apiService.setToken(null);
      setState(initialState);
      setState((s) => ({ ...s, status: 'unauthenticated' }));
    }
  };

  /**
   * Computed values
   * These make it easier to use the context
   */
  const isLoading = state.status === 'loading';
  const isAuthenticated = state.status === 'authenticated';
  const error = state.error;

  /**
   * Context value
   * This is what components receive when they use useAuth()
   */
  const value: AuthContextType = {
    state,
    login,
    register,
    logout,
    isLoading,
    isAuthenticated,
    error,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

/**
 * useAuth Hook
 *
 * Use this hook in any component to access authentication.
 *
 * Example:
 * function MyComponent() {
 *   const { user, isAuthenticated, login } = useAuth();
 *
 *   return (
 *     <Text>{isAuthenticated ? `Hello, ${user.name}` : 'Not logged in'}</Text>
 *   );
 * }
 */
export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }

  return context;
}

/**
 * Alternative: useAuthState
 * If you only need the state without methods
 */
export function useAuthState(): AuthState {
  const { state } = useAuth();
  return state;
}

/**
 * Alternative: useAuthActions
 * If you only need the methods
 */
export function useAuthActions() {
  const { login, register, logout } = useAuth();
  return { login, register, logout };
}
