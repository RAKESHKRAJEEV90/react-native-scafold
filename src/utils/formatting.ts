/**
 * Formatting Utilities
 *
 * Utility functions work exactly the same in React Native as in React web!
 * These are pure JavaScript/TypeScript functions that can be reused anywhere.
 *
 * No difference between web and native for utility functions.
 */

/**
 * Format a date to a readable string
 *
 * @param date - Date object or timestamp
 * @returns Formatted date string
 *
 * Example: formatDate(new Date()) => "January 1, 2024"
 */
export function formatDate(date: Date | number): string {
  const dateObj = typeof date === 'number' ? new Date(date) : date;

  return dateObj.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

/**
 * Format a number with thousand separators
 *
 * @param num - Number to format
 * @returns Formatted number string
 *
 * Example: formatNumber(1234567) => "1,234,567"
 */
export function formatNumber(num: number): string {
  return num.toLocaleString('en-US');
}

/**
 * Truncate a string to a maximum length
 *
 * @param str - String to truncate
 * @param maxLength - Maximum length
 * @returns Truncated string with ellipsis
 *
 * Example: truncateString("Hello World", 8) => "Hello..."
 */
export function truncateString(str: string, maxLength: number): string {
  if (str.length <= maxLength) {
    return str;
  }
  return str.slice(0, maxLength - 3) + '...';
}

/**
 * Capitalize first letter of each word
 *
 * @param str - String to capitalize
 * @returns Capitalized string
 *
 * Example: capitalizeWords("hello world") => "Hello World"
 */
export function capitalizeWords(str: string): string {
  return str
    .split(' ')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
}

/**
 * Generate a random ID
 *
 * @returns Random alphanumeric ID
 *
 * Example: generateId() => "a1b2c3d4e5"
 */
export function generateId(): string {
  return Math.random().toString(36).substr(2, 9);
}

/**
 * Debounce a function
 *
 * @param func - Function to debounce
 * @param delay - Delay in milliseconds
 * @returns Debounced function
 *
 * Useful for search inputs, scroll handlers, etc.
 * Works the same as debounce in web development!
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  delay: number
): (...args: Parameters<T>) => void {
  let timeoutId: NodeJS.Timeout;

  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
}

/**
 * Validate email format
 *
 * @param email - Email string to validate
 * @returns True if valid email format
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}
