/**
 * Button Component
 *
 * A reusable button component demonstrating:
 * 1. Creating reusable components (same as React web!)
 * 2. Props and TypeScript typing
 * 3. Component composition
 * 4. TouchableOpacity vs HTML button
 *
 * This component works just like a React web component!
 */

import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
} from 'react-native';

/**
 * Props Interface
 *
 * Defining props works exactly the same as in React web.
 * TypeScript typing is identical!
 */
interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'danger';
  disabled?: boolean;
  style?: ViewStyle; // Optional custom styles
}

/**
 * Button Component
 *
 * Web equivalent:
 * <button onClick={handleClick}>Click Me</button>
 *
 * React Native:
 * <TouchableOpacity onPress={handlePress}>
 *   <Text>Click Me</Text>
 * </TouchableOpacity>
 */
export default function Button({
  title,
  onPress,
  variant = 'primary',
  disabled = false,
  style,
}: ButtonProps) {
  /**
   * Get button style based on variant
   *
   * This is similar to using CSS classes in web:
   * className={`button ${variant}`}
   */
  const getButtonStyle = (): ViewStyle => {
    const variantStyles: Record<string, ViewStyle> = {
      primary: styles.buttonPrimary,
      secondary: styles.buttonSecondary,
      danger: styles.buttonDanger,
    };

    return variantStyles[variant] || styles.buttonPrimary;
  };

  /**
   * Get text style based on variant
   */
  const getTextStyle = (): TextStyle => {
    // All variants use white text in this example
    return styles.buttonText;
  };

  return (
    <TouchableOpacity
      /**
       * Style Arrays
       *
       * In React Native, you can pass an array of styles.
       * Later styles override earlier ones (like CSS cascading).
       *
       * This is similar to:
       * className="button primary disabled"
       */
      style={[
        styles.button,
        getButtonStyle(),
        disabled && styles.buttonDisabled,
        style, // Custom styles from props
      ]}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.7}
    >
      <Text style={[getTextStyle(), disabled && styles.textDisabled]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
}

/**
 * Styles
 *
 * Component-specific styles, just like you might have
 * a separate CSS file for a component in web.
 */
const styles = StyleSheet.create({
  /**
   * Base button style
   * Applied to all button variants
   */
  button: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 8, // Spacing between buttons
    minHeight: 44, // iOS Human Interface Guidelines minimum touch target
  },

  /**
   * Variant Styles
   * Like different CSS classes for button types
   */
  buttonPrimary: {
    backgroundColor: '#007AFF',
  },
  buttonSecondary: {
    backgroundColor: '#5856D6',
  },
  buttonDanger: {
    backgroundColor: '#FF3B30',
  },

  /**
   * Disabled State
   * Like :disabled pseudo-class in CSS
   */
  buttonDisabled: {
    backgroundColor: '#ccc',
    opacity: 0.6,
  },

  /**
   * Text Styles
   */
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  textDisabled: {
    color: '#999',
  },
});
