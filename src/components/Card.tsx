/**
 * Card Component
 *
 * A simple card container component demonstrating:
 * 1. Component composition (children pattern)
 * 2. Styling containers
 * 3. Shadow and elevation (platform-specific)
 *
 * This is like a div with a card class in web development.
 */

import React, { ReactNode } from 'react';
import { View, StyleSheet, ViewStyle, Platform } from 'react-native';

/**
 * Props Interface
 */
interface CardProps {
  children: ReactNode; // Same as in React web!
  style?: ViewStyle;
}

/**
 * Card Component
 *
 * Web equivalent:
 * <div className="card">
 *   {children}
 * </div>
 *
 * React Native:
 * <View style={styles.card}>
 *   {children}
 * </View>
 */
export default function Card({ children, style }: CardProps) {
  return (
    <View style={[styles.card, style]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,

    /**
     * Shadows and Elevation
     *
     * Shadows work differently on iOS and Android:
     *
     * iOS uses shadow properties:
     * - shadowColor
     * - shadowOffset
     * - shadowOpacity
     * - shadowRadius
     *
     * Android uses elevation:
     * - elevation (a single number)
     *
     * Web uses:
     * - box-shadow
     *
     * Platform.select() lets you specify different values per platform
     */
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: {
          width: 0,
          height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 4,
      },
      android: {
        elevation: 3,
      },
      web: {
        // For web, we can use boxShadow (though not standard React Native)
        // In a real app, you might need a library like react-native-web
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      },
    }),
  },
});
