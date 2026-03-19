/**
 * Root Layout
 *
 * This is the entry point of the entire application.
 * The AuthProvider wraps everything to provide authentication context globally.
 *
 * Flow:
 * 1. App starts
 * 2. AuthProvider initializes and checks for saved auth session
 * 3. RootNavigator shows either Login or Dashboard based on auth state
 *
 * Web equivalent: Wrapping your entire app with Redux Provider or Context Provider
 */

import { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { useFrameworkReady } from '@/hooks/useFrameworkReady';
import { AuthProvider } from '@/src/contexts/AuthContext';
import RootNavigator from '@/src/navigation/RootNavigator';

export default function RootLayout() {
  useFrameworkReady();

  return (
    <>
      <AuthProvider>
        <RootNavigator />
      </AuthProvider>
      <StatusBar style="auto" />
    </>
  );
}
