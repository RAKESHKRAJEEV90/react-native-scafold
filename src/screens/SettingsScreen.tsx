/**
 * SettingsScreen - AsyncStorage & Custom Hook Example
 *
 * This screen demonstrates:
 * 1. Using custom hooks (useAsyncStorage)
 * 2. Persistent storage with AsyncStorage
 * 3. Switch and TextInput components
 * 4. Form handling in React Native
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TextInput,
  Switch,
  Alert,
  Platform,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '@/src/types/navigation';
import { useAsyncStorage, clearAllStorage } from '@/src/hooks/useAsyncStorage';
import Button from '@/src/components/Button';
import Card from '@/src/components/Card';

type SettingsScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Settings'>;
};

/**
 * Settings interface
 * Define the shape of our settings object
 */
interface UserSettings {
  username: string;
  emailNotifications: boolean;
  darkMode: boolean;
  fontSize: number;
}

export default function SettingsScreen({ navigation }: SettingsScreenProps) {
  /**
   * Using Custom Hook for Persistent Storage
   *
   * Our useAsyncStorage hook works like useState, but also:
   * - Loads initial value from AsyncStorage
   * - Saves changes to AsyncStorage automatically
   * - Provides loading and error states
   *
   * This is similar to using a custom hook with localStorage in web React
   */
  const [settings, setSettings, loading, error] = useAsyncStorage<UserSettings>(
    'userSettings',
    {
      username: 'Guest',
      emailNotifications: true,
      darkMode: false,
      fontSize: 16,
    }
  );

  /**
   * Local state for form input
   * We use this temporarily before saving to AsyncStorage
   */
  const [tempUsername, setTempUsername] = useState(settings.username);

  /**
   * Update username in storage
   */
  const handleSaveUsername = async () => {
    await setSettings({
      ...settings,
      username: tempUsername,
    });

    /**
     * Alert API vs window.alert
     *
     * React Native:
     * - Alert.alert(title, message, buttons)
     * - Native modal dialog on both iOS and Android
     * - Can have multiple buttons with different actions
     *
     * Web:
     * - window.alert(message)
     * - Browser alert dialog
     * - Only has OK button
     */
    if (Platform.OS !== 'web') {
      Alert.alert('Success', 'Username saved successfully!');
    }
  };

  /**
   * Toggle notification setting
   */
  const handleToggleNotifications = async (value: boolean) => {
    await setSettings({
      ...settings,
      emailNotifications: value,
    });
  };

  /**
   * Toggle dark mode
   */
  const handleToggleDarkMode = async (value: boolean) => {
    await setSettings({
      ...settings,
      darkMode: value,
    });
  };

  /**
   * Change font size
   */
  const handleChangeFontSize = async (size: number) => {
    await setSettings({
      ...settings,
      fontSize: size,
    });
  };

  /**
   * Clear all storage
   */
  const handleClearStorage = () => {
    if (Platform.OS !== 'web') {
      Alert.alert(
        'Clear Storage',
        'Are you sure you want to clear all stored data?',
        [
          {
            text: 'Cancel',
            style: 'cancel',
          },
          {
            text: 'Clear',
            style: 'destructive',
            onPress: async () => {
              await clearAllStorage();
              Alert.alert('Success', 'All storage cleared!');
            },
          },
        ]
      );
    } else {
      // Simple confirm for web
      if (confirm('Are you sure you want to clear all stored data?')) {
        clearAllStorage();
      }
    }
  };

  /**
   * Show loading state
   */
  if (loading) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Loading settings...</Text>
        </View>
      </SafeAreaView>
    );
  }

  /**
   * Show error state
   */
  if (error) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Error: {error.message}</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.contentContainer}
      >
        <View style={styles.container}>
          <Text style={styles.title}>Settings</Text>

          {/**
           * Username Input
           */}
          <Card>
            <Text style={styles.sectionTitle}>Profile</Text>

            <Text style={styles.label}>Username</Text>

            {/**
             * TextInput vs <input>
             *
             * TextInput is React Native's input component.
             *
             * Key differences from HTML <input>:
             * - No type="text", type="email", etc. (use keyboardType instead)
             * - onChangeText instead of onChange
             * - value is controlled the same way as in React web
             * - No placeholder pseudo-element (use placeholderTextColor)
             *
             * Web:
             * <input type="text" onChange={(e) => setValue(e.target.value)} />
             *
             * React Native:
             * <TextInput onChangeText={setValue} />
             */}
            <TextInput
              style={styles.input}
              value={tempUsername}
              onChangeText={setTempUsername}
              placeholder="Enter username"
              placeholderTextColor="#999"
              /**
               * Auto-correction and keyboard settings
               * These don't exist in web inputs
               */
              autoCapitalize="none"
              autoCorrect={false}
            />

            <Button
              title="Save Username"
              onPress={handleSaveUsername}
              variant="primary"
            />

            <Text style={styles.savedValue}>
              Saved username: {settings.username}
            </Text>
          </Card>

          {/**
           * Notification Settings
           */}
          <Card>
            <Text style={styles.sectionTitle}>Notifications</Text>

            <View style={styles.switchRow}>
              <Text style={styles.switchLabel}>Email Notifications</Text>

              {/**
               * Switch vs <input type="checkbox">
               *
               * Switch is React Native's toggle component.
               *
               * Web equivalent:
               * <input type="checkbox" checked={value} onChange={() => setValue(!value)} />
               *
               * React Native:
               * - More mobile-friendly (larger touch target)
               * - Native look on iOS and Android
               * - onValueChange instead of onChange
               * - value instead of checked
               */}
              <Switch
                value={settings.emailNotifications}
                onValueChange={handleToggleNotifications}
                /**
                 * iOS-specific styling
                 * trackColor and thumbColor don't exist in web
                 */
                trackColor={{ false: '#767577', true: '#81b0ff' }}
                thumbColor={settings.emailNotifications ? '#007AFF' : '#f4f3f4'}
              />
            </View>
          </Card>

          {/**
           * Appearance Settings
           */}
          <Card>
            <Text style={styles.sectionTitle}>Appearance</Text>

            <View style={styles.switchRow}>
              <Text style={styles.switchLabel}>Dark Mode</Text>
              <Switch
                value={settings.darkMode}
                onValueChange={handleToggleDarkMode}
                trackColor={{ false: '#767577', true: '#81b0ff' }}
                thumbColor={settings.darkMode ? '#007AFF' : '#f4f3f4'}
              />
            </View>

            <Text style={styles.label}>Font Size: {settings.fontSize}px</Text>

            <View style={styles.buttonRow}>
              <Button
                title="Small"
                onPress={() => handleChangeFontSize(14)}
                variant={settings.fontSize === 14 ? 'primary' : 'secondary'}
              />
              <Button
                title="Medium"
                onPress={() => handleChangeFontSize(16)}
                variant={settings.fontSize === 16 ? 'primary' : 'secondary'}
              />
              <Button
                title="Large"
                onPress={() => handleChangeFontSize(18)}
                variant={settings.fontSize === 18 ? 'primary' : 'secondary'}
              />
            </View>
          </Card>

          {/**
           * Storage Info
           */}
          <Card>
            <Text style={styles.sectionTitle}>Storage Information</Text>

            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>AsyncStorage vs localStorage:</Text>
              <Text style={styles.infoText}>
                • AsyncStorage is asynchronous (returns Promises){'\n'}
                • localStorage is synchronous (blocks main thread){'\n'}
                • Both store key-value pairs as strings{'\n'}
                • Both persist across app restarts
              </Text>
            </View>

            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Storage Location:</Text>
              <Text style={styles.infoText}>
                • iOS: Documents directory{'\n'}
                • Android: RocksDB or SQLite{'\n'}
                • Web: localStorage API (when using Expo)
              </Text>
            </View>

            <Button
              title="Clear All Storage"
              onPress={handleClearStorage}
              variant="danger"
            />
          </Card>

          {/**
           * Platform Detection
           */}
          <Card>
            <Text style={styles.sectionTitle}>Platform Information</Text>

            <Text style={styles.infoText}>
              Current Platform: {Platform.OS}
            </Text>
            <Text style={styles.infoText}>
              Platform Version: {Platform.Version}
            </Text>

            {/**
             * Platform-specific code
             *
             * You can run different code based on platform:
             * - Platform.OS: 'ios', 'android', 'web'
             * - Platform.select(): Choose value per platform
             */}
            <Text style={styles.infoText}>
              {Platform.select({
                ios: 'Running on iOS',
                android: 'Running on Android',
                web: 'Running on Web',
                default: 'Running on unknown platform',
              })}
            </Text>
          </Card>

          <Button
            title="Back to Home"
            onPress={() => navigation.navigate('Home')}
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
    marginBottom: 16,
    color: '#1a1a1a',
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
    color: '#333',
  },
  /**
   * TextInput Styling
   *
   * Note: TextInput doesn't have :focus pseudo-class like CSS.
   * You need to handle focus state manually if needed.
   */
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 16,
    color: '#1a1a1a',
  },
  savedValue: {
    marginTop: 8,
    fontSize: 14,
    color: '#666',
    fontStyle: 'italic',
  },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  switchLabel: {
    fontSize: 16,
    color: '#333',
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 12,
  },
  infoItem: {
    marginBottom: 16,
  },
  infoLabel: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
    color: '#1a1a1a',
  },
  infoText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#666',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 18,
    color: '#666',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  errorText: {
    fontSize: 16,
    color: '#FF3B30',
    textAlign: 'center',
  },
});
