# 📁 Folder Structure Guide

A visual guide to understanding the React Native project structure.

```
project/
│
├── 📱 app/                          # Expo Router app directory (entry point)
│   ├── _layout.tsx                  # Root layout - initializes navigation
│   └── +not-found.tsx               # 404 screen
│
├── 🎨 src/                          # Main source code directory
│   │
│   ├── 📺 screens/                  # Screen components (like pages in web)
│   │   ├── HomeScreen.tsx           # ✅ Counter example with useState
│   │   ├── DetailsScreen.tsx        # ✅ Navigation & props demo
│   │   └── SettingsScreen.tsx       # ✅ AsyncStorage & forms demo
│   │
│   ├── 🧩 components/               # Reusable UI components
│   │   ├── Button.tsx               # ✅ Custom button with variants
│   │   └── Card.tsx                 # ✅ Container with shadows
│   │
│   ├── 🧭 navigation/               # Navigation setup
│   │   └── RootNavigator.tsx        # ✅ Main navigation container
│   │
│   ├── 🪝 hooks/                    # Custom React hooks
│   │   └── useAsyncStorage.ts       # ✅ Persistent storage hook
│   │
│   ├── 🛠️  utils/                   # Utility functions
│   │   ├── formatting.ts            # ✅ Date, number formatting
│   │   └── dimensions.ts            # ✅ Screen dimension helpers
│   │
│   └── 📝 types/                    # TypeScript definitions
│       └── navigation.ts            # ✅ Navigation types
│
├── 🖼️  assets/                      # Static assets
│   └── images/                      # Images and icons
│
├── 📄 Configuration Files
│   ├── package.json                 # Dependencies and scripts
│   ├── tsconfig.json                # TypeScript configuration
│   ├── app.json                     # Expo configuration
│   └── .prettierrc                  # Code formatting rules
│
└── 📚 Documentation
    ├── README.md                    # Comprehensive guide
    └── FOLDER_STRUCTURE.md          # This file
```

## 🔍 What Goes Where?

### `/src/screens/`
**Purpose:** Full-screen components that users navigate to

**When to add here:**
- Creating a new "page" in your app
- Building a new section users can navigate to
- Each screen gets its own file

**Examples:**
- Login screen
- Profile screen
- Product listing screen

### `/src/components/`
**Purpose:** Reusable UI pieces used across multiple screens

**When to add here:**
- Creating a button, card, or input that's used in multiple places
- Building a header, footer, or sidebar
- Making any UI component that's reused

**Examples:**
- Custom buttons
- Loading spinners
- Modal dialogs

### `/src/navigation/`
**Purpose:** Navigation configuration and routing setup

**When to add here:**
- Setting up screen stacks
- Configuring tab navigation
- Defining navigation structure

**Examples:**
- Main navigation container
- Tab navigator
- Drawer navigator

### `/src/hooks/`
**Purpose:** Custom React hooks for shared logic

**When to add here:**
- Extracting reusable stateful logic
- Creating hooks that multiple components need
- Managing side effects that are reused

**Examples:**
- useAuth (authentication logic)
- useApi (API calls)
- useTheme (theme management)

### `/src/utils/`
**Purpose:** Pure JavaScript/TypeScript utility functions

**When to add here:**
- Helper functions
- Formatters
- Validators
- Constants

**Examples:**
- Date formatting
- String manipulation
- API URL builders

### `/src/types/`
**Purpose:** TypeScript type definitions and interfaces

**When to add here:**
- Shared interfaces
- Type definitions
- Enums

**Examples:**
- API response types
- Navigation param types
- Model interfaces

## 🎯 Quick Reference

### Adding a New Screen

1. Create file in `/src/screens/NewScreen.tsx`
2. Add type to `/src/types/navigation.ts`
3. Add screen to `/src/navigation/RootNavigator.tsx`

```typescript
// 1. src/screens/NewScreen.tsx
export default function NewScreen() {
  return <View><Text>New Screen</Text></View>
}

// 2. src/types/navigation.ts
export type RootStackParamList = {
  // ... existing screens
  NewScreen: undefined;
}

// 3. src/navigation/RootNavigator.tsx
<Stack.Screen name="NewScreen" component={NewScreen} />
```

### Adding a New Component

1. Create file in `/src/components/NewComponent.tsx`
2. Import and use in any screen

```typescript
// 1. src/components/NewComponent.tsx
export default function NewComponent() {
  return <View><Text>New Component</Text></View>
}

// 2. Use in any screen
import NewComponent from '@/src/components/NewComponent';
```

### Adding a New Hook

1. Create file in `/src/hooks/useNewHook.ts`
2. Import and use in any component

```typescript
// 1. src/hooks/useNewHook.ts
export function useNewHook() {
  const [state, setState] = useState();
  return [state, setState];
}

// 2. Use in any component
const [state, setState] = useNewHook();
```

## 📊 Comparison with React Web Project

| React Native | React Web (typical) |
|-------------|-------------------|
| `/src/screens/` | `/src/pages/` or `/src/routes/` |
| `/src/navigation/` | React Router setup in `App.tsx` |
| `/src/components/` | `/src/components/` (same!) |
| `/src/hooks/` | `/src/hooks/` (same!) |
| `/src/utils/` | `/src/utils/` (same!) |
| `/app/` (Expo Router) | N/A (web uses React Router) |
| StyleSheet | `.css` or `.module.css` files |

## 💡 Best Practices

1. **One component per file** - Keep files focused and manageable
2. **Co-locate related code** - Keep related files close together
3. **Use index files** - Export multiple components from one folder
4. **Name files clearly** - Use descriptive names (e.g., `UserProfileScreen.tsx`)
5. **Follow conventions** - Screens end with "Screen", hooks start with "use"

## 🚀 Growing Your Project

As your project grows, consider adding:

- `/src/services/` - API service classes
- `/src/contexts/` - React Context providers
- `/src/constants/` - App-wide constants
- `/src/styles/` - Shared styles and themes
- `/src/models/` - Data models and classes
- `/src/store/` - State management (Redux, Zustand, etc.)

## 📖 Further Reading

- [Expo Router Docs](https://docs.expo.dev/router/introduction/)
- [React Navigation Docs](https://reactnavigation.org/)
- [React Native Best Practices](https://reactnative.dev/docs/performance)
