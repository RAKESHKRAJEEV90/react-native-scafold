/**
 * Navigation Types
 *
 * In React Native, we define navigation types similar to how you might
 * define route types in React Router. This provides TypeScript safety
 * for navigation params.
 *
 * Web equivalent: This is like defining your route configuration in React Router
 * but with TypeScript types for the params passed between routes.
 */

export type RootStackParamList = {
  Home: undefined; // No params needed for Home screen
  Details: {
    // Like query params or route params in React Router
    itemId: string;
    itemName: string;
  };
  Settings: undefined;
};
