/**
 * Root Navigator
 *
 * Main navigation hub that switches between auth and app navigators
 * based on user authentication state.
 *
 * This is how the navigation changes based on whether user is logged in:
 * - Unauthenticated: Shows Login/Register screens
 * - Authenticated: Shows Dashboard and app screens
 *
 * Web equivalent: Conditional routing based on isLoggedIn state
 */

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAuth } from '@/src/contexts/AuthContext';
import { RootStackParamList } from '@/src/types/navigation';

// Import navigators
import AuthNavigator from '@/src/navigation/AuthNavigator';

// Import screens
import DashboardScreen from '@/src/screens/DashboardScreen';
import HomeScreen from '@/src/screens/HomeScreen';
import DetailsScreen from '@/src/screens/DetailsScreen';
import SettingsScreen from '@/src/screens/SettingsScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    // Optional: Show splash screen while checking auth state
    return null;
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: {
            backgroundColor: '#007AFF',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          animationEnabled: true,
        }}
      >
        {isAuthenticated ? (
          /**
           * App Navigator (when authenticated)
           * These screens are only shown to logged-in users
           */
          <>
            <Stack.Screen
              name="Home"
              component={DashboardScreen}
              options={{
                title: 'Dashboard',
                headerShown: false,
              }}
            />
            <Stack.Screen
              name="Details"
              component={DetailsScreen}
              options={{
                title: 'Details',
              }}
            />
            <Stack.Screen
              name="Settings"
              component={SettingsScreen}
              options={{
                title: 'Settings',
              }}
            />
          </>
        ) : (
          /**
           * Auth Navigator (when not authenticated)
           * These screens are only shown to guests
           *
           * Web equivalent:
           * if (!isLoggedIn) {
           *   return <LoginPage />;
           * }
           */
          <Stack.Screen
            name="Auth"
            component={AuthNavigator}
            options={{
              headerShown: false,
              animationEnabled: false,
            }}
          />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
