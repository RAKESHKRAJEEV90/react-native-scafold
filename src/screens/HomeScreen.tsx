/**
 * HomeScreen - Counter Example
 *
 * This screen demonstrates:
 * 1. Basic React Native components (View, Text, ScrollView, etc.)
 * 2. State management with useState (same as React web!)
 * 3. StyleSheet vs CSS
 * 4. Navigation to other screens
 *
 * Key React Native vs React Web concepts explained inline
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '@/src/types/navigation';
import Button from '@/src/components/Button';
import Card from '@/src/components/Card';

type HomeScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Home'>;
};

export default function HomeScreen({ navigation }: HomeScreenProps) {
  /**
   * State Management
   *
   * Good news! useState works EXACTLY the same as in React web.
   * All React hooks (useState, useEffect, useCallback, etc.) work identically.
   */
  const [count, setCount] = useState(0);

  /**
   * Navigation
   *
   * In web React Router, you might use:
   * - useNavigate() or <Link to="/details">
   *
   * In React Native:
   * - navigation.navigate('Details', { params })
   *
   * Notice we pass the screen name, not a URL path
   */
  const handleNavigateToDetails = () => {
    navigation.navigate('Details', {
      itemId: '123',
      itemName: 'Sample Item',
    });
  };

  const handleNavigateToSettings = () => {
    navigation.navigate('Settings');
  };

  return (
    /**
     * SafeAreaView - React Native specific
     *
     * This component ensures content doesn't overlap with:
     * - iPhone notch
     * - Status bar
     * - Home indicator
     *
     * Web equivalent: Not needed in web, but similar to padding-top
     * for fixed headers
     */
    <SafeAreaView style={styles.safeArea}>
      {/**
       * ScrollView vs <div style={{ overflow: 'scroll' }}>
       *
       * ScrollView is like a scrollable div in web, but:
       * - Optimized for mobile touch gestures
       * - Has momentum scrolling built-in
       * - Better performance on mobile devices
       *
       * Use ScrollView when you have content that might exceed screen height
       */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.contentContainer}
      >
        {/**
         * View vs <div>
         *
         * View is the most basic building block in React Native.
         * - It's like a <div> in web development
         * - Cannot have text directly inside (must use <Text>)
         * - Uses flexbox by default (display: flex is automatic!)
         * - No CSS - uses StyleSheet or inline styles
         */}
        <View style={styles.container}>
          {/**
           * Text vs <p>, <span>, <h1>, etc.
           *
           * In React Native, ALL text must be inside a <Text> component.
           * - You can't just put text in a View like you can in a div
           * - No <h1>, <h2>, <p> tags - use Text with different styles
           * - Text is NOT selectable by default (unlike web)
           */}
          <Text style={styles.title}>Welcome to React Native!</Text>

          <Text style={styles.subtitle}>
            Counter Example (useState works the same!)
          </Text>

          {/**
           * Card Component
           *
           * This is a custom component (check components/Card.tsx)
           * Components work exactly like in React web!
           */}
          <Card>
            <Text style={styles.counterText}>Count: {count}</Text>

            <View style={styles.buttonRow}>
              {/**
               * TouchableOpacity vs <button>
               *
               * In React Native, we don't have <button>.
               * Instead we use touchable components:
               * - TouchableOpacity: Dims when pressed
               * - TouchableHighlight: Shows highlight color
               * - TouchableWithoutFeedback: No visual feedback
               * - Pressable: Most flexible, recommended for new code
               *
               * These handle touch events better than onClick on View
               */}
              <TouchableOpacity
                style={[styles.button, styles.buttonPrimary]}
                onPress={() => setCount(count + 1)}
                /**
                 * activeOpacity controls the opacity when pressed
                 * This is like :active state in CSS
                 */
                activeOpacity={0.7}
              >
                <Text style={styles.buttonText}>Increment</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.button, styles.buttonSecondary]}
                onPress={() => setCount(count - 1)}
                activeOpacity={0.7}
              >
                <Text style={styles.buttonText}>Decrement</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={[styles.button, styles.buttonDanger]}
              onPress={() => setCount(0)}
              activeOpacity={0.7}
            >
              <Text style={styles.buttonText}>Reset</Text>
            </TouchableOpacity>
          </Card>

          {/**
           * Navigation Section
           */}
          <Card>
            <Text style={styles.sectionTitle}>Navigation Examples</Text>
            <Text style={styles.description}>
              Navigation in React Native uses a stack-based system, similar to
              how mobile apps work. Screens stack on top of each other.
            </Text>

            {/**
             * Using our custom Button component
             * Props work exactly the same as in React web!
             */}
            <Button
              title="Go to Details Screen"
              onPress={handleNavigateToDetails}
              variant="primary"
            />

            <Button
              title="Go to Settings Screen"
              onPress={handleNavigateToSettings}
              variant="secondary"
            />
          </Card>

          {/**
           * Information Section
           */}
          <Card>
            <Text style={styles.sectionTitle}>Key Concepts</Text>

            <View style={styles.infoItem}>
              <Text style={styles.infoTitle}>1. No CSS Files</Text>
              <Text style={styles.infoText}>
                React Native uses StyleSheet.create() or inline styles. No
                .css files, no CSS modules.
              </Text>
            </View>

            <View style={styles.infoItem}>
              <Text style={styles.infoTitle}>2. Flexbox by Default</Text>
              <Text style={styles.infoText}>
                Every View uses flexbox automatically. Default is
                flexDirection: 'column' (unlike web which defaults to 'row').
              </Text>
            </View>

            <View style={styles.infoItem}>
              <Text style={styles.infoTitle}>3. No onClick</Text>
              <Text style={styles.infoText}>
                Use onPress instead of onClick. React Native uses touch events
                optimized for mobile.
              </Text>
            </View>

            <View style={styles.infoItem}>
              <Text style={styles.infoTitle}>4. Platform Specific Code</Text>
              <Text style={styles.infoText}>
                Use Platform.OS to detect iOS/Android and apply different
                styles or logic.
              </Text>
            </View>
          </Card>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

/**
 * StyleSheet vs CSS
 *
 * React Native uses JavaScript objects for styling, not CSS files.
 *
 * Key differences:
 * 1. Properties use camelCase: backgroundColor (not background-color)
 * 2. No units: 16 not '16px' (defaults to density-independent pixels)
 * 3. Limited properties: Only a subset of CSS is supported
 * 4. No cascading: Styles don't cascade like CSS (more explicit)
 * 5. flexbox: Always uses flexbox (no block, inline, etc.)
 *
 * Benefits:
 * - Type safety with TypeScript
 * - Performance optimization (styles are validated once)
 * - No CSS class name conflicts
 *
 * StyleSheet.create() is like defining your CSS, but it:
 * - Validates styles in development
 * - Optimizes for performance
 * - Provides autocompletion in IDEs
 */
const styles = StyleSheet.create({
  safeArea: {
    flex: 1, // flex: 1 means "take up all available space"
    backgroundColor: '#f5f5f5',
  },
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    // This is like padding on the scrollable content
    padding: 16,
  },
  container: {
    // No need to specify display: 'flex' - it's automatic!
    // Default flexDirection is 'column' (vertical stacking)
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
    color: '#1a1a1a',
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 24,
    color: '#666',
  },
  counterText: {
    fontSize: 48,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 24,
    color: '#007AFF',
  },
  buttonRow: {
    flexDirection: 'row', // Makes children horizontal (like flex-direction: row)
    justifyContent: 'space-between',
    marginBottom: 12,
    gap: 12, // Gap works like in CSS flexbox!
  },
  button: {
    paddingVertical: 12, // Vertical padding
    paddingHorizontal: 24, // Horizontal padding
    borderRadius: 8,
    alignItems: 'center', // Centers children horizontally (in column direction)
    justifyContent: 'center', // Centers children vertically (in column direction)
    minWidth: 120,
  },
  buttonPrimary: {
    backgroundColor: '#007AFF',
  },
  buttonSecondary: {
    backgroundColor: '#5856D6',
  },
  buttonDanger: {
    backgroundColor: '#FF3B30',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#1a1a1a',
  },
  description: {
    fontSize: 14,
    lineHeight: 20, // Line height for better readability
    marginBottom: 16,
    color: '#666',
  },
  infoItem: {
    marginBottom: 16,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
    color: '#1a1a1a',
  },
  infoText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#666',
  },
});
