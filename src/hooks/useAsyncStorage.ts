/**
 * useAsyncStorage Hook
 *
 * This is a custom hook for persistent storage in React Native.
 * It's similar to using localStorage in web development, but asynchronous.
 *
 * Web equivalent:
 * - localStorage.setItem('key', 'value')
 * - localStorage.getItem('key')
 *
 * React Native:
 * - AsyncStorage.setItem('key', 'value') - Returns a Promise
 * - AsyncStorage.getItem('key') - Returns a Promise
 *
 * Key difference: AsyncStorage is ASYNCHRONOUS (hence the name)
 * while localStorage in web is synchronous.
 */

import { useState, useEffect, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Custom hook for using AsyncStorage with React state
 *
 * This pattern is similar to using localStorage with useState in React web,
 * but handles the asynchronous nature of mobile storage.
 *
 * @param key - Storage key (like the key in localStorage)
 * @param initialValue - Default value if nothing is stored
 * @returns [value, setValue, loading, error] tuple
 */
export function useAsyncStorage<T>(
  key: string,
  initialValue: T
): [T, (value: T) => Promise<void>, boolean, Error | null] {
  /**
   * State Management
   *
   * - value: The current stored value
   * - loading: Whether we're loading from storage
   * - error: Any error that occurred
   */
  const [value, setValue] = useState<T>(initialValue);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);

  /**
   * Load value from AsyncStorage on mount
   *
   * This is like reading from localStorage when component mounts,
   * but we need to handle the async operation with useEffect.
   */
  useEffect(() => {
    const loadStoredValue = async () => {
      try {
        setLoading(true);

        // Get the stored value
        const storedValue = await AsyncStorage.getItem(key);

        if (storedValue !== null) {
          // Parse the JSON string back to our type
          // AsyncStorage only stores strings, like localStorage
          const parsedValue = JSON.parse(storedValue) as T;
          setValue(parsedValue);
        }

        setError(null);
      } catch (err) {
        setError(
          err instanceof Error ? err : new Error('Failed to load stored value')
        );
        console.error('Error loading from AsyncStorage:', err);
      } finally {
        setLoading(false);
      }
    };

    loadStoredValue();
  }, [key]);

  /**
   * Update value in both state and AsyncStorage
   *
   * Web equivalent:
   * const saveValue = (newValue) => {
   *   setValue(newValue);
   *   localStorage.setItem(key, JSON.stringify(newValue));
   * }
   */
  const updateValue = useCallback(
    async (newValue: T) => {
      try {
        // Update React state immediately (optimistic update)
        setValue(newValue);

        // Store in AsyncStorage (this happens asynchronously)
        await AsyncStorage.setItem(key, JSON.stringify(newValue));

        setError(null);
      } catch (err) {
        setError(
          err instanceof Error ? err : new Error('Failed to save value')
        );
        console.error('Error saving to AsyncStorage:', err);

        // Optionally: reload the old value on error
        // In production, you might want more sophisticated error handling
      }
    },
    [key]
  );

  /**
   * Return the same pattern as useState, but with loading and error states
   *
   * Usage:
   * const [username, setUsername, loading, error] = useAsyncStorage('username', '');
   */
  return [value, updateValue, loading, error];
}

/**
 * Additional AsyncStorage Utilities
 *
 * These are helper functions for common AsyncStorage operations.
 * Similar to utility functions you might create for localStorage in web.
 */

/**
 * Clear all stored data
 * Like localStorage.clear() in web
 */
export async function clearAllStorage(): Promise<void> {
  try {
    await AsyncStorage.clear();
  } catch (error) {
    console.error('Error clearing AsyncStorage:', error);
    throw error;
  }
}

/**
 * Remove a specific item
 * Like localStorage.removeItem(key) in web
 */
export async function removeStorageItem(key: string): Promise<void> {
  try {
    await AsyncStorage.removeItem(key);
  } catch (error) {
    console.error('Error removing item from AsyncStorage:', error);
    throw error;
  }
}

/**
 * Get all keys in storage
 * Like Object.keys(localStorage) in web
 */
export async function getAllStorageKeys(): Promise<string[]> {
  try {
    const keys = await AsyncStorage.getAllKeys();
    return keys;
  } catch (error) {
    console.error('Error getting storage keys:', error);
    throw error;
  }
}
