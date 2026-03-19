# 🔌 API Integration Guide

Step-by-step guide to connect your React Native app to a real backend.

## Current Architecture

```
Your App ← Mock Data (Default)
Your App ← Real Backend API (Optional)
```

## How Mock Data Works

By default, the app uses mock data and doesn't need a backend:

```typescript
// src/services/api.ts
const USE_MOCK_DATA = !process.env.EXPO_PUBLIC_API_URL;

if (USE_MOCK_DATA) {
  // Returns mock data
  return { success: true, data: mockData };
} else {
  // Calls real API
  const response = await fetch(API_BASE_URL + endpoint);
  return response.json();
}
```

## Switching to Real API

### Step 1: Set Environment Variable

Create or edit `.env` file in project root:

```env
EXPO_PUBLIC_API_URL=http://localhost:3000/api
```

Replace with your actual API URL:
- Development: `http://localhost:3000/api`
- Staging: `https://api-staging.example.com`
- Production: `https://api.example.com`

### Step 2: Restart Development Server

```bash
npm run dev
```

The app will now use your real API instead of mock data.

## Required API Endpoints

Your backend must implement these endpoints:

### Authentication

#### POST /auth/login
Login with email and password.

**Request:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "user": {
    "id": "user-123",
    "email": "user@example.com",
    "name": "John Doe",
    "avatar": "https://example.com/avatar.jpg",
    "createdAt": "2024-01-01T00:00:00Z"
  },
  "token": "eyJhbGc..."
}
```

**Error (401):**
```json
{
  "success": false,
  "message": "Invalid credentials"
}
```

#### POST /auth/register
Register a new user.

**Request:**
```json
{
  "email": "newuser@example.com",
  "password": "password123",
  "name": "Jane Doe"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Registration successful",
  "user": { ... },
  "token": "eyJhbGc..."
}
```

#### POST /auth/logout
Logout current user.

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "success": true,
  "message": "Logged out"
}
```

### Dashboard

#### GET /dashboard
Get dashboard metrics.

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "id": "dashboard-1",
  "userId": "user-123",
  "totalRevenue": 125450,
  "totalOrders": 1240,
  "totalCustomers": 856,
  "conversionRate": 3.24,
  "lastUpdated": "2024-01-15T10:30:00Z"
}
```

### Products

#### GET /products?page=1&pageSize=10
Get paginated products.

**Response (200):**
```json
{
  "items": [
    {
      "id": "prod-1",
      "name": "Wireless Headphones",
      "price": 79.99,
      "category": "Electronics",
      "image": "https://example.com/image.jpg",
      "rating": 4.5,
      "inStock": true
    }
  ],
  "total": 50,
  "page": 1,
  "pageSize": 10,
  "hasMore": true
}
```

#### GET /products/:id
Get single product.

**Response (200):**
```json
{
  "id": "prod-1",
  "name": "Wireless Headphones",
  "price": 79.99,
  "category": "Electronics",
  "image": "https://example.com/image.jpg",
  "rating": 4.5,
  "inStock": true
}
```

### Orders

#### GET /orders?page=1&pageSize=10
Get user's orders.

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "items": [
    {
      "id": "order-1",
      "userId": "user-123",
      "productId": "prod-1",
      "quantity": 1,
      "totalPrice": 79.99,
      "status": "completed",
      "createdAt": "2024-01-15T10:30:00Z"
    }
  ],
  "total": 10,
  "page": 1,
  "pageSize": 10,
  "hasMore": false
}
```

#### GET /orders/:id
Get single order.

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "id": "order-1",
  "userId": "user-123",
  "productId": "prod-1",
  "quantity": 1,
  "totalPrice": 79.99,
  "status": "completed",
  "createdAt": "2024-01-15T10:30:00Z"
}
```

#### POST /orders
Create new order.

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Request:**
```json
{
  "productId": "prod-1",
  "quantity": 2
}
```

**Response (201):**
```json
{
  "id": "order-2",
  "userId": "user-123",
  "productId": "prod-1",
  "quantity": 2,
  "totalPrice": 159.98,
  "status": "pending",
  "createdAt": "2024-01-15T11:00:00Z"
}
```

### User

#### GET /users/me
Get current user profile.

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "id": "user-123",
  "email": "user@example.com",
  "name": "John Doe",
  "avatar": "https://example.com/avatar.jpg",
  "createdAt": "2024-01-01T00:00:00Z"
}
```

#### PATCH /users/me
Update user profile.

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Request:**
```json
{
  "name": "Jane Doe",
  "avatar": "https://example.com/new-avatar.jpg"
}
```

**Response (200):**
```json
{
  "id": "user-123",
  "email": "user@example.com",
  "name": "Jane Doe",
  "avatar": "https://example.com/new-avatar.jpg",
  "createdAt": "2024-01-01T00:00:00Z"
}
```

## Authentication

### Token Format

The app uses Bearer tokens. Send in Authorization header:

```
Authorization: Bearer eyJhbGc...
```

### Token Lifecycle

1. **User logs in** → Backend returns token
2. **Token stored** → Saved to AsyncStorage
3. **Token sent** → Included in all authenticated requests
4. **Token restored** → On app restart
5. **Token cleared** → On logout

### Recommended Implementation

Use JWT (JSON Web Tokens):

```typescript
// Node.js/Express example
const token = jwt.sign(
  { userId: user.id },
  process.env.JWT_SECRET,
  { expiresIn: '7d' }
);
```

## Error Handling

The app expects standard HTTP status codes:

- **200** - Success
- **201** - Created
- **400** - Bad request (validation error)
- **401** - Unauthorized (invalid credentials)
- **403** - Forbidden (insufficient permissions)
- **404** - Not found
- **500** - Server error

### Error Response Format

```json
{
  "success": false,
  "message": "User not found"
}
```

## CORS Setup

If frontend and backend are on different domains, enable CORS:

```javascript
// Express example
const cors = require('cors');
app.use(cors({
  origin: ['http://localhost:3000', 'https://example.com'],
  credentials: true
}));
```

## Testing Integration

### Step 1: Start Backend

```bash
cd your-backend
npm start  # or your start command
```

### Step 2: Set API URL

Update `.env`:
```env
EXPO_PUBLIC_API_URL=http://localhost:3000/api
```

### Step 3: Start App

```bash
npm run dev
```

### Step 4: Test Login

1. Open app in browser or simulator
2. Login with test credentials
3. Check browser console for API calls
4. Verify dashboard loads with real data

### Step 5: Verify API Calls

Open browser DevTools (F12) and check Network tab:
- POST /auth/login
- GET /dashboard
- GET /products

## Debugging API Issues

### Issue: "Failed to connect to API"

**Solution:** Check if backend is running and URL is correct.

```typescript
// In src/services/api.ts
console.log('API Base URL:', API_BASE_URL);
```

### Issue: "CORS error"

**Solution:** Enable CORS on backend.

```
Access-Control-Allow-Origin: *
Access-Control-Allow-Methods: GET, POST, PUT, DELETE
Access-Control-Allow-Headers: Content-Type, Authorization
```

### Issue: "401 Unauthorized"

**Solution:** Token not being sent or expired.

```typescript
// Verify token is saved
const token = await AsyncStorage.getItem('authToken');
console.log('Saved token:', token);
```

### Issue: "Network request failed"

**Solution:**
- Check network connection
- Verify API URL is accessible
- Check if backend is running
- On iOS simulator, use `http://localhost` instead of `127.0.0.1`

## Backend Examples

### Node.js/Express

```javascript
const express = require('express');
const app = express();

app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;

  // Validate credentials
  const user = await User.findOne({ email });
  if (!user || !user.validatePassword(password)) {
    return res.status(401).json({
      success: false,
      message: 'Invalid credentials'
    });
  }

  // Generate token
  const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET);

  res.json({
    success: true,
    user: {
      id: user.id,
      email: user.email,
      name: user.name
    },
    token
  });
});

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});
```

### Python/Flask

```python
from flask import Flask, request, jsonify
from flask_cors import CORS
import jwt

app = Flask(__name__)
CORS(app)

@app.route('/api/auth/login', methods=['POST'])
def login():
    data = request.json
    email = data.get('email')
    password = data.get('password')

    user = User.query.filter_by(email=email).first()
    if not user or not user.check_password(password):
        return jsonify({
            'success': False,
            'message': 'Invalid credentials'
        }), 401

    token = jwt.encode(
        {'userId': user.id},
        app.config['SECRET_KEY'],
        algorithm='HS256'
    )

    return jsonify({
        'success': True,
        'user': {
            'id': user.id,
            'email': user.email,
            'name': user.name
        },
        'token': token
    })

if __name__ == '__main__':
    app.run(debug=True, port=3000)
```

## Performance Optimization

### Caching

Add response caching:

```typescript
private cache = new Map<string, any>();

async request<T>(endpoint: string) {
  const cacheKey = `${endpoint}:${this.token}`;

  if (this.cache.has(cacheKey)) {
    return this.cache.get(cacheKey);
  }

  const response = await fetch(...);
  this.cache.set(cacheKey, response);

  return response;
}
```

### Request Debouncing

Prevent duplicate requests:

```typescript
private pendingRequests = new Map<string, Promise<any>>();

async request<T>(endpoint: string) {
  if (this.pendingRequests.has(endpoint)) {
    return this.pendingRequests.get(endpoint);
  }

  const promise = fetch(...);
  this.pendingRequests.set(endpoint, promise);

  const result = await promise;
  this.pendingRequests.delete(endpoint);

  return result;
}
```

## Security Best Practices

1. **Always use HTTPS** in production
2. **Validate all inputs** on backend
3. **Use short-lived tokens** (15-30 minutes)
4. **Implement token refresh** for long sessions
5. **Never store sensitive data** in localStorage/AsyncStorage
6. **Use secure headers** (HSTS, CSP, etc.)
7. **Rate limit** authentication endpoints
8. **Log security events** for monitoring

## Deployment

### Environment Variables

For different deployments, update API_URL:

```bash
# Development
EXPO_PUBLIC_API_URL=http://localhost:3000/api

# Staging
EXPO_PUBLIC_API_URL=https://api-staging.example.com

# Production
EXPO_PUBLIC_API_URL=https://api.example.com
```

Build for each environment:

```bash
# Web
npm run build:web

# iOS
expo build:ios

# Android
expo build:android
```

## Next Steps

1. ✅ Understand API requirements (this guide)
2. ✅ Set up your backend
3. ✅ Test API endpoints with Postman
4. ✅ Update EXPO_PUBLIC_API_URL
5. ✅ Test integration with the app
6. ✅ Deploy to production

**Happy integrating!** 🚀
