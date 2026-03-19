/**
 * DetailsScreen - Navigation & Props Example
 *
 * This screen demonstrates:
 * 1. Receiving navigation parameters (like route params in React Router)
 * 2. Going back to previous screen
 * 3. Passing data between screens
 * 4. Using useRoute and useNavigation hooks
 */

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp, useRoute } from '@react-navigation/native';
import { RootStackParamList } from '@/src/types/navigation';
import Button from '@/src/components/Button';
import Card from '@/src/components/Card';

/**
 * Type definitions for navigation and route
 *
 * This is similar to typing route params in React Router with TypeScript
 */
type DetailsScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'Details'
>;
type DetailsScreenRouteProp = RouteProp<RootStackParamList, 'Details'>;

type DetailsScreenProps = {
  navigation: DetailsScreenNavigationProp;
  route: DetailsScreenRouteProp;
};

export default function DetailsScreen({ navigation, route }: DetailsScreenProps) {
  /**
   * Getting Route Parameters
   *
   * In React Router, you might use:
   * - const { id } = useParams()
   * - const [searchParams] = useSearchParams()
   *
   * In React Native Navigation:
   * - route.params contains all passed parameters
   * - These are strongly typed with TypeScript
   */
  const { itemId, itemName } = route.params;

  /**
   * Alternative: Using hooks
   *
   * You can also use useRoute() hook instead of props
   * This is similar to useLocation() in React Router
   */
  // const route = useRoute<DetailsScreenRouteProp>();

  /**
   * Navigation Methods
   *
   * React Router:
   * - navigate('/path')
   * - navigate(-1) to go back
   *
   * React Native Navigation:
   * - navigation.navigate('ScreenName')
   * - navigation.goBack()
   * - navigation.push() - adds new screen to stack even if same screen
   * - navigation.replace() - replaces current screen
   * - navigation.popToTop() - goes to first screen in stack
   */
  const handleGoBack = () => {
    navigation.goBack();
  };

  const handleNavigateToSettings = () => {
    // You can navigate to any screen from anywhere
    navigation.navigate('Settings');
  };

  const handleNavigateToHome = () => {
    // Navigate to Home screen
    navigation.navigate('Home');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.contentContainer}
      >
        <View style={styles.container}>
          <Text style={styles.title}>Details Screen</Text>

          <Card>
            <Text style={styles.sectionTitle}>Received Parameters</Text>
            <Text style={styles.description}>
              These parameters were passed from the Home screen using
              navigation.navigate()
            </Text>

            <View style={styles.paramItem}>
              <Text style={styles.paramLabel}>Item ID:</Text>
              <Text style={styles.paramValue}>{itemId}</Text>
            </View>

            <View style={styles.paramItem}>
              <Text style={styles.paramLabel}>Item Name:</Text>
              <Text style={styles.paramValue}>{itemName}</Text>
            </View>
          </Card>

          <Card>
            <Text style={styles.sectionTitle}>Navigation Concepts</Text>

            <View style={styles.conceptItem}>
              <Text style={styles.conceptTitle}>Stack Navigation</Text>
              <Text style={styles.conceptText}>
                Screens are stacked on top of each other. When you navigate to
                a new screen, it slides in from the right (iOS) or bottom
                (Android).
              </Text>
            </View>

            <View style={styles.conceptItem}>
              <Text style={styles.conceptTitle}>Back Navigation</Text>
              <Text style={styles.conceptText}>
                You can swipe from the left edge (iOS) or press the back button
                (Android) to go back. The navigation.goBack() method does the
                same thing.
              </Text>
            </View>

            <View style={styles.conceptItem}>
              <Text style={styles.conceptTitle}>Passing Data</Text>
              <Text style={styles.conceptText}>
                Data is passed as parameters in navigation.navigate(). This is
                similar to route params or state in React Router.
              </Text>
            </View>
          </Card>

          <Card>
            <Text style={styles.sectionTitle}>Navigation Actions</Text>

            <Button title="Go Back" onPress={handleGoBack} variant="primary" />

            <Button
              title="Go to Settings"
              onPress={handleNavigateToSettings}
              variant="secondary"
            />

            <Button
              title="Go to Home"
              onPress={handleNavigateToHome}
              variant="secondary"
            />
          </Card>

          <Card>
            <Text style={styles.sectionTitle}>Web vs Native Navigation</Text>

            <View style={styles.comparisonItem}>
              <Text style={styles.comparisonLabel}>Web (React Router):</Text>
              <Text style={styles.comparisonCode}>
                navigate('/details?id=123')
              </Text>
            </View>

            <View style={styles.comparisonItem}>
              <Text style={styles.comparisonLabel}>Native (RN Navigation):</Text>
              <Text style={styles.comparisonCode}>
                navigation.navigate('Details', {'{'}itemId: '123'{'}'})
              </Text>
            </View>

            <View style={styles.infoBox}>
              <Text style={styles.infoText}>
                React Native navigation is screen-based (like mobile apps), not
                URL-based (like websites). There's no address bar or URL history
                in mobile apps.
              </Text>
            </View>
          </Card>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    padding: 16,
  },
  container: {
    // Container styles
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 24,
    color: '#1a1a1a',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#1a1a1a',
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 16,
    color: '#666',
  },
  paramItem: {
    flexDirection: 'row',
    marginBottom: 12,
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: '#f9f9f9',
    borderRadius: 6,
  },
  paramLabel: {
    fontSize: 16,
    fontWeight: '600',
    marginRight: 8,
    color: '#333',
  },
  paramValue: {
    fontSize: 16,
    color: '#007AFF',
  },
  conceptItem: {
    marginBottom: 16,
  },
  conceptTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
    color: '#1a1a1a',
  },
  conceptText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#666',
  },
  comparisonItem: {
    marginBottom: 16,
  },
  comparisonLabel: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
    color: '#333',
  },
  comparisonCode: {
    fontSize: 13,
    fontFamily: 'monospace',
    backgroundColor: '#f0f0f0',
    padding: 8,
    borderRadius: 4,
    color: '#d73a49',
  },
  infoBox: {
    backgroundColor: '#e3f2fd',
    padding: 12,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#007AFF',
  },
  infoText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#1565c0',
  },
});
