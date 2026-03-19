/**
 * Login Screen
 *
 * This screen handles user login with email and password.
 * Demonstrates:
 * - Form handling
 * - TextInput validation
 * - Loading states
 * - Error handling
 * - Using AuthContext
 *
 * Web equivalent: Login page component with form validation
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TextInput,
  ActivityIndicator,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useAuth } from '@/src/contexts/AuthContext';
import Button from '@/src/components/Button';
import Card from '@/src/components/Card';
import { mockCredentials } from '@/src/utils/mockData';

type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
};

type LoginScreenProps = {
  navigation: NativeStackNavigationProp<AuthStackParamList, 'Login'>;
};

export default function LoginScreen({ navigation }: LoginScreenProps) {
  const { login, isLoading, error: authError } = useAuth();

  // Form state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  /**
   * Validate form before submission
   *
   * Web equivalent: Using form validation libraries or custom logic
   */
  const validateForm = (): boolean => {
    const newErrors: typeof errors = {};

    // Email validation
    if (!email) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Invalid email format';
    }

    // Password validation
    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 4) {
      newErrors.password = 'Password must be at least 4 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /**
   * Handle login button press
   */
  const handleLogin = async () => {
    if (!validateForm()) {
      return;
    }

    try {
      await login(email, password);
      // Navigation happens automatically based on auth state in RootNavigator
    } catch (error) {
      // Error is displayed from AuthContext
      console.error('Login failed:', error);
    }
  };

  /**
   * Pre-fill demo credentials
   * Useful for testing
   */
  const handleDemoLogin = () => {
    setEmail(mockCredentials.email);
    setPassword(mockCredentials.password);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.headerSection}>
          <Text style={styles.title}>Welcome Back</Text>
          <Text style={styles.subtitle}>Sign in to your account to continue</Text>
        </View>

        {/* Login Form */}
        <Card>
          {/* Error Message */}
          {authError && (
            <View style={styles.errorBox}>
              <Text style={styles.errorText}>{authError}</Text>
            </View>
          )}

          {/* Email Input */}
          <View style={styles.inputSection}>
            <Text style={styles.label}>Email Address</Text>
            <TextInput
              style={[styles.input, errors.email && styles.inputError]}
              placeholder="you@example.com"
              placeholderTextColor="#999"
              value={email}
              onChangeText={(text) => {
                setEmail(text);
                if (errors.email) {
                  setErrors((e) => ({ ...e, email: undefined }));
                }
              }}
              editable={!isLoading}
              autoCapitalize="none"
              keyboardType="email-address"
              autoComplete="email"
            />
            {errors.email && (
              <Text style={styles.errorMessage}>{errors.email}</Text>
            )}
          </View>

          {/* Password Input */}
          <View style={styles.inputSection}>
            <Text style={styles.label}>Password</Text>
            <TextInput
              style={[styles.input, errors.password && styles.inputError]}
              placeholder="Enter your password"
              placeholderTextColor="#999"
              value={password}
              onChangeText={(text) => {
                setPassword(text);
                if (errors.password) {
                  setErrors((e) => ({ ...e, password: undefined }));
                }
              }}
              editable={!isLoading}
              secureTextEntry
              autoComplete="password"
            />
            {errors.password && (
              <Text style={styles.errorMessage}>{errors.password}</Text>
            )}
          </View>

          {/* Login Button */}
          <Button
            title={isLoading ? 'Logging in...' : 'Sign In'}
            onPress={handleLogin}
            disabled={isLoading}
            variant="primary"
          />

          {/* Demo Login Helper */}
          <Button
            title="Use Demo Credentials"
            onPress={handleDemoLogin}
            disabled={isLoading}
            variant="secondary"
          />
        </Card>

        {/* Demo Info */}
        <Card>
          <Text style={styles.infoTitle}>Demo Credentials</Text>
          <Text style={styles.infoText}>
            Email: {mockCredentials.email}
          </Text>
          <Text style={styles.infoText}>
            Password: {mockCredentials.password}
          </Text>
          <Text style={styles.infoSubtext}>
            Or register a new account below
          </Text>
        </Card>

        {/* Register Link */}
        <View style={styles.registerSection}>
          <Text style={styles.registerText}>Don't have an account? </Text>
          <Button
            title="Create Account"
            onPress={() => navigation.navigate('Register')}
            disabled={isLoading}
            variant="secondary"
          />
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
  container: {
    padding: 16,
  },
  headerSection: {
    marginBottom: 32,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    lineHeight: 20,
  },
  inputSection: {
    marginBottom: 16,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: '#1a1a1a',
  },
  inputError: {
    borderColor: '#FF3B30',
  },
  errorMessage: {
    color: '#FF3B30',
    fontSize: 13,
    marginTop: 4,
  },
  errorBox: {
    backgroundColor: '#ffebee',
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#FF3B30',
  },
  errorText: {
    color: '#c62828',
    fontSize: 14,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
    color: '#1a1a1a',
  },
  infoText: {
    fontSize: 14,
    color: '#333',
    marginBottom: 4,
    fontFamily: 'monospace',
  },
  infoSubtext: {
    fontSize: 12,
    color: '#999',
    marginTop: 8,
    fontStyle: 'italic',
  },
  registerSection: {
    alignItems: 'center',
    marginTop: 16,
  },
  registerText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 12,
  },
});
