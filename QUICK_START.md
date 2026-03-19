# 🚀 Quick Start Guide

Get up and running in 5 minutes!

## 🎯 What You'll Learn

This scaffold demonstrates:
- ✅ React Native components vs HTML elements
- ✅ StyleSheet vs CSS
- ✅ Navigation (React Navigation vs React Router)
- ✅ State management with hooks (same as web!)
- ✅ Persistent storage (AsyncStorage vs localStorage)
- ✅ Platform-specific code (iOS/Android/Web)

## 📦 Installation

```bash
# Install dependencies
npm install
```

## ▶️ Running the App

### Option 1: Web (Fastest)
```bash
npm run dev
# Press 'w' to open in browser
```
Opens at `http://localhost:8081`

### Option 2: iOS Simulator (macOS only)
```bash
npm run dev
# Press 'i' to open iOS simulator
```
Requires Xcode installed.

### Option 3: Android Emulator
```bash
npm run dev
# Press 'a' to open Android emulator
```
Requires Android Studio installed.

### Option 4: Physical Device
```bash
npm run dev
# Scan QR code with Expo Go app
```
Download Expo Go from App Store (iOS) or Play Store (Android).

## 🎓 Learning Path

### 1️⃣ Start Here: HomeScreen (5 min)
**File:** `src/screens/HomeScreen.tsx`

**What you'll learn:**
- `<View>` vs `<div>`
- `<Text>` vs `<p>`, `<span>`, `<h1>`
- `StyleSheet` vs CSS
- `TouchableOpacity` vs `<button>`
- `ScrollView` vs overflow scroll
- How to navigate between screens

**Key takeaway:** useState and all React hooks work exactly the same!

### 2️⃣ Navigation: DetailsScreen (5 min)
**File:** `src/screens/DetailsScreen.tsx`

**What you'll learn:**
- How navigation works (stack-based)
- Passing parameters between screens
- Going back to previous screen
- TypeScript types for navigation

**Key takeaway:** Similar to React Router, but screen-based instead of URL-based.

### 3️⃣ Storage: SettingsScreen (5 min)
**File:** `src/screens/SettingsScreen.tsx`

**What you'll learn:**
- AsyncStorage vs localStorage
- `<TextInput>` vs `<input>`
- `<Switch>` vs checkbox
- Platform detection (iOS/Android/Web)
- Custom hooks (useAsyncStorage)

**Key takeaway:** AsyncStorage is asynchronous, localStorage is synchronous.

### 4️⃣ Components (5 min)
**Files:** `src/components/Button.tsx`, `src/components/Card.tsx`

**What you'll learn:**
- Creating reusable components (same as web!)
- Component props and TypeScript
- Style composition with arrays
- Platform-specific styling

**Key takeaway:** React component patterns work identically to web!

### 5️⃣ Hooks & Utils (5 min)
**Files:** `src/hooks/useAsyncStorage.ts`, `src/utils/*.ts`

**What you'll learn:**
- Custom hooks work the same!
- Utility functions are pure JavaScript
- No difference from web for these

**Key takeaway:** If it doesn't touch the UI, it's the same as web!

## 🎨 Try These Exercises

### Exercise 1: Modify Styles
**Goal:** Get comfortable with StyleSheet

1. Open `src/screens/HomeScreen.tsx`
2. Find the `styles` object at the bottom
3. Change `backgroundColor` in `safeArea` style
4. Change `fontSize` in `title` style
5. Add `padding: 20` to `container` style

**See the changes:** Save and watch the app reload!

### Exercise 2: Add a New Screen
**Goal:** Practice navigation setup

1. Create `src/screens/AboutScreen.tsx`
2. Add `About: undefined` to navigation types
3. Add screen to `RootNavigator.tsx`
4. Add navigation button in HomeScreen

**Hint:** Copy DetailsScreen structure to get started!

### Exercise 3: Create a Custom Component
**Goal:** Build reusable components

1. Create `src/components/Badge.tsx`
2. Add props for `text` and `color`
3. Use it in HomeScreen or DetailsScreen

**Hint:** Look at Button.tsx for reference!

### Exercise 4: Add AsyncStorage
**Goal:** Practice persistent storage

1. Use `useAsyncStorage` hook in a screen
2. Store a user's name or preference
3. Display the stored value
4. Add a button to clear storage

**Hint:** Check SettingsScreen for examples!

## 📚 Code Walkthrough

### Understanding a Screen

Every screen follows this pattern:

```typescript
// 1. Imports
import { View, Text, StyleSheet } from 'react-native';

// 2. Component
export default function MyScreen() {
  // 3. State (works like web!)
  const [count, setCount] = useState(0);

  // 4. JSX (similar to web, different components)
  return (
    <View style={styles.container}>
      <Text>{count}</Text>
    </View>
  );
}

// 5. Styles (instead of CSS)
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  }
});
```

### Understanding Navigation

```typescript
// Navigate to a screen
navigation.navigate('ScreenName', { param: 'value' });

// Go back
navigation.goBack();

// Receive parameters
const { param } = route.params;
```

### Understanding StyleSheet

```javascript
// CSS equivalent:
// .container {
//   display: flex;
//   flex-direction: column;
//   background-color: #fff;
//   padding: 20px;
// }

// React Native StyleSheet:
const styles = StyleSheet.create({
  container: {
    // display: 'flex' is automatic!
    // flexDirection: 'column' is default!
    backgroundColor: '#fff',
    padding: 20, // No 'px' - just number
  }
});
```

## 🐛 Common Issues & Solutions

### Issue: "Unable to resolve module"
**Solution:** Make sure you installed dependencies
```bash
npm install
```

### Issue: Metro bundler stuck
**Solution:** Clear cache and restart
```bash
npm start -- --clear
```

### Issue: "No bundle URL present"
**Solution:** Reload the app or restart Metro

### Issue: TypeScript errors
**Solution:** Run type check to see details
```bash
npm run typecheck
```

## 🎯 What's Different from Web?

### ✅ Same as Web
- React hooks (useState, useEffect, etc.)
- Component composition
- Props and state
- TypeScript
- npm packages (most of them)

### ❌ Different from Web
- No HTML elements (`<div>` → `<View>`)
- No CSS files (use StyleSheet)
- Different navigation (React Navigation)
- Async storage instead of localStorage
- Platform-specific APIs

## 📖 Next Steps

1. **Read the code** - Every file has detailed comments
2. **Make changes** - Best way to learn is by doing
3. **Read the README** - Comprehensive guide
4. **Check folder structure** - See FOLDER_STRUCTURE.md
5. **Build something** - Start a real project!

## 🔗 Helpful Resources

### Documentation
- [React Native Docs](https://reactnative.dev/)
- [Expo Docs](https://docs.expo.dev/)
- [React Navigation](https://reactnavigation.org/)

### Tutorials
- [React Native Express](https://www.reactnative.express/)
- [Expo Tutorial](https://docs.expo.dev/tutorial/introduction/)

### Community
- [React Native Community](https://github.com/react-native-community)
- [Expo Discord](https://chat.expo.dev/)
- [Stack Overflow](https://stackoverflow.com/questions/tagged/react-native)

## 💡 Pro Tips

1. **Use TypeScript** - Catch errors early
2. **Read error messages** - They're usually helpful
3. **Use console.log** - Debugging works like web
4. **Check docs first** - Most questions are answered there
5. **Start simple** - Don't use complex libraries right away
6. **Test on real devices** - Simulators don't catch everything
7. **Use Expo Go** - Fastest way to test on device
8. **Learn Flexbox** - It's the only layout system

## 🎉 You're Ready!

You now have a working React Native app with:
- ✅ Navigation between screens
- ✅ State management
- ✅ Persistent storage
- ✅ Reusable components
- ✅ Custom hooks
- ✅ TypeScript types
- ✅ Detailed comments explaining everything

**Now go build something amazing!** 🚀

---

Need help? Check the README.md for comprehensive explanations!
