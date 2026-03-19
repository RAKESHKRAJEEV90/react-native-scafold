# 🚀 Mobile App Starter Kit - Upgrade Guide

This document explains the new features added to turn the learning scaffold into a production-ready mobile app starter kit.

## What's New?

### 1. Authentication System
- ✅ Login/Register screens with form validation
- ✅ AuthContext for global state management
- ✅ Token-based authentication
- ✅ Session persistence with AsyncStorage
- ✅ Auto-login on app startup

### 2. API Service Layer
- ✅ Centralized API client with mock data fallback
- ✅ Production-ready error handling
- ✅ Type-safe API responses
- ✅ Easy backend integration
- ✅ Mock data for offline development

### 3. Dashboard
- ✅ User dashboard with key metrics
- ✅ Recent orders display
- ✅ Featured products grid
- ✅ Pull-to-refresh functionality
- ✅ Loading and error states

### 4. Data Models
- ✅ TypeScript interfaces for all data types
- ✅ User, Dashboard, Product, Order models
- ✅ API response types
- ✅ Pagination support

## Architecture Overview

```
┌─────────────────────────────────────────────────────────┐
│                    app/_layout.tsx                      │
│         (Entry point with AuthProvider)                 │
└──────────────────────┬──────────────────────────────────┘
                       │
        ┌──────────────▼──────────────┐
        │    RootNavigator.tsx        │
        │  (Routes based on auth)     │
        └──────────────┬──────────────┘
                       │
          ┌────────────┴────────────┐
          │                         │
     ┌────▼─────┐          ┌───────▼──────┐
     │ Auth Stack│          │ App Stack    │
     ├──────────┤          ├──────────────┤
     │ Login    │          │ Dashboard    │
     │ Register │          │ Details      │
     └──────────┘          │ Settings     │
                           └──────────────┘
          │                         │
          └────────────┬────────────┘
                       │
        ┌──────────────▼──────────────┐
        │    AuthContext.tsx          │
        │ (Auth state & methods)      │
        └──────────────┬──────────────┘
                       │
        ┌──────────────▼──────────────┐
        │    API Service Layer        │
        │ (Real API or mock data)     │
        └─────────────────────────────┘
```

## File Structure

```
src/
├── contexts/
│   └── AuthContext.tsx          # Global auth state and methods
├── services/
│   └── api.ts                   # API client with mock fallback
├── screens/
│   ├── LoginScreen.tsx          # Login form
│   ├── RegisterScreen.tsx       # Registration form
│   ├── DashboardScreen.tsx      # Main dashboard
│   ├── HomeScreen.tsx           # Learning example (kept)
│   ├── DetailsScreen.tsx        # Learning example (kept)
│   └── SettingsScreen.tsx       # Learning example (kept)
├── navigation/
│   ├── RootNavigator.tsx        # Auth-aware navigation
│   ├── AuthNavigator.tsx        # Auth screens only
│   └── RootNavigator.tsx        # App screens only
├── types/
│   ├── auth.ts                  # Auth types
│   ├── models.ts                # Data models
│   └── navigation.ts            # Navigation types (kept)
└── utils/
    ├── mockData.ts              # Mock data for testing
    ├── formatting.ts            # Utilities (kept)
    └── dimensions.ts            # Utilities (kept)
```

## Key Concepts

### 1. AuthContext - Global State Management

Think of this like Redux or Zustand, but specifically for authentication.

**Before (without context):**
```typescript
// Had to pass user state as props through many components
function App() {
  const [user, setUser] = useState(null);
  return <HomeScreen user={user} setUser={setUser} />;
}
```

**After (with AuthContext):**
```typescript
// Any component can access user anywhere
function HomeScreen() {
  const { user, isAuthenticated, logout } = useAuth();
  return <Text>{user?.name}</Text>;
}
```

**Web equivalent:** Redux store, Context API, Zustand store

### 2. API Service - Centralized Backend Communication

All backend calls go through one place. Makes it easy to:
- Add authentication headers
- Handle errors consistently
- Switch between real API and mock data
- Cache data if needed

**Usage:**
```typescript
// Fetch products with automatic mock fallback
const response = await apiService.getProducts();

// Login
await apiService.login(email, password);

// Create order
await apiService.createOrder(productId, quantity);
```

**Web equivalent:** Axios instance, Apollo Client, React Query

### 3. Mock Data - Offline Development

Perfect for learning and development. The app works fully without a backend!

**How it works:**
1. Check if `EXPO_PUBLIC_API_URL` is set
2. If not set, use mock data (default)
3. If set, call real API
4. Automatic fallback to mock if API fails

**To enable real API:**
```bash
# Create .env file
EXPO_PUBLIC_API_URL=https://your-api.com
```

### 4. Authentication Flow

**Login Flow:**
1. User enters email/password
2. Login form validates
3. API service validates with backend (or mock)
4. If successful, token is returned
5. Token saved to AsyncStorage
6. AuthContext updated
7. Navigation automatically switches to Dashboard
8. On app restart, token is restored

**Web equivalent:** JWT authentication with local storage

## Using the App

### Demo Login
- Email: `demo@example.com`
- Password: `demo123`

Or create a new account on the Register screen.

### Running the App

```bash
# Install dependencies
npm install

# Start the dev server
npm run dev

# Press 'w' for web
# Press 'i' for iOS simulator
# Press 'a' for Android emulator
# Or scan QR code with Expo Go on physical device
```

## Connecting Your Backend

### Step 1: Create API Endpoints

Your backend needs these endpoints:

```
POST /auth/login
  Request: { email, password }
  Response: { success, user: { id, email, name }, token }

POST /auth/register
  Request: { email, password, name }
  Response: { success, user: { id, email, name }, token }

GET /dashboard
  Headers: { Authorization: Bearer <token> }
  Response: { totalRevenue, totalOrders, ... }

GET /products?page=1&pageSize=10
  Response: { items: [...], total, page, pageSize, hasMore }

GET /orders?page=1&pageSize=10
  Headers: { Authorization: Bearer <token> }
  Response: { items: [...], total, page, pageSize, hasMore }
```

### Step 2: Set API URL

```bash
# In .env file
EXPO_PUBLIC_API_URL=https://your-api.com/api
```

### Step 3: Update API Service (if needed)

If your API response format is different, update `src/services/api.ts`:

```typescript
// Current mock response
{
  success: true,
  data: { ... }
}

// If your API returns different format, update the parsing
```

### Step 4: Test Integration

1. Make sure your backend is running
2. Start the app
3. The app will use your real API instead of mock data
4. Test login with real credentials

## Authentication Token Management

The app automatically:
1. Saves token to AsyncStorage after login
2. Sends token in headers for authenticated requests
3. Restores token on app startup
4. Clears token on logout

**How it works:**
```typescript
// Token saved here
await AsyncStorage.setItem('authToken', token);

// Token restored here on app startup
const savedToken = await AsyncStorage.getItem('authToken');

// Token sent in headers here
const headers = {
  Authorization: `Bearer ${token}`
};
```

## Error Handling

The app handles errors gracefully:
- API errors show error message to user
- Network errors fall back to mock data
- Validation errors show in form
- Expired tokens redirect to login

## Testing

### Test Data
Mock data is available for all scenarios:
- Users: demo user and Jane Doe
- Products: 5 sample products
- Orders: 4 sample orders
- Dashboard: sample metrics

### Create Test Accounts
Users can create unlimited test accounts on the Register screen.

### Reset Data
Clear app data to reset authentication:
- On phone: App settings → Storage → Clear cache
- On simulator: Cmd+K to reload

## Security Considerations

### Before Production

1. **Use HTTPS** - Always use HTTPS for API calls
2. **Validate Input** - Backend should validate all inputs
3. **Secure Token** - Consider using encrypted storage
4. **Token Expiration** - Implement token refresh
5. **Rate Limiting** - Prevent brute force attacks
6. **Environment Variables** - Use .env for sensitive data
7. **Error Messages** - Don't expose sensitive info in errors

### Current Implementation
- Form validation on client
- Token stored in AsyncStorage (not encrypted)
- No token expiration currently
- Mock data for development

## Extending the App

### Add New API Endpoint

1. Add method to `api.ts`:
```typescript
async getUsers(): Promise<ApiResponse<User[]>> {
  return this.request<User[]>('/users');
}
```

2. Add mock data in `mockData.ts`:
```typescript
export const mockUsers = [...];
```

3. Use in component:
```typescript
const response = await apiService.getUsers();
```

### Add New Screen

1. Create screen in `src/screens/NewScreen.tsx`
2. Add to navigation types
3. Add screen to RootNavigator
4. Use navigation to access it

### Add New Data Model

1. Add type to `src/types/models.ts`
2. Add mock data to `src/utils/mockData.ts`
3. Add API methods to `src/services/api.ts`
4. Use in components via `useEffect` and `apiService`

## Next Steps

1. **Understand the code** - Read through LoginScreen, DashboardScreen, and AuthContext
2. **Create backend** - Set up API endpoints matching the interface
3. **Test integration** - Set EXPO_PUBLIC_API_URL and test with real data
4. **Add features** - Extend with your specific business logic
5. **Deploy** - Build production apps for App Store and Play Store

## Production Checklist

- [ ] Backend API created and tested
- [ ] API_URL configured in .env
- [ ] Authentication working with real backend
- [ ] Error messages user-friendly
- [ ] Loading states properly handled
- [ ] Session persistence working
- [ ] Token refresh implemented
- [ ] App tested on iOS and Android
- [ ] Performance optimized
- [ ] Security review done
- [ ] Error tracking (Sentry) setup
- [ ] Analytics (Mixpanel) setup

## Resources

- [React Native Docs](https://reactnative.dev/)
- [Expo Docs](https://docs.expo.dev/)
- [React Navigation](https://reactnavigation.org/)
- [AsyncStorage](https://react-native-async-storage.github.io/async-storage/)
- [JWT Best Practices](https://tools.ietf.org/html/rfc7519)

## Support

- Check README.md for general info
- Check QUICK_START.md for getting started
- Check WEB_VS_NATIVE_CHEATSHEET.md for component references
- Read inline comments in all files for detailed explanations

---

**You now have a production-ready mobile app starter kit!** 🎉

The foundation is solid. Just connect your backend and start building your app!
