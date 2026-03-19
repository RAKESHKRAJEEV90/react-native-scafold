# React Native Learning Scaffold

A comprehensive React Native application designed to help React web developers understand native mobile development concepts. This project uses TypeScript and Expo for cross-platform development (iOS, Android, and Web).

## 📋 Table of Contents

- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [React Web vs React Native](#react-web-vs-react-native)
- [Key Concepts](#key-concepts)
- [Folder Structure Explained](#folder-structure-explained)
- [Testing](#testing)
- [Additional Resources](#additional-resources)

## 🏗️ Project Structure

```
project/
├── src/
│   ├── components/       # Reusable UI components
│   │   ├── Button.tsx
│   │   └── Card.tsx
│   ├── screens/         # Screen components (like pages in web)
│   │   ├── HomeScreen.tsx
│   │   ├── DetailsScreen.tsx
│   │   └── SettingsScreen.tsx
│   ├── navigation/      # Navigation setup
│   │   └── RootNavigator.tsx
│   ├── hooks/          # Custom React hooks
│   │   └── useAsyncStorage.ts
│   ├── utils/          # Utility functions
│   │   ├── formatting.ts
│   │   └── dimensions.ts
│   └── types/          # TypeScript type definitions
│       └── navigation.ts
├── app/                # Expo Router app directory
│   └── _layout.tsx
├── assets/            # Images, fonts, etc.
├── app.json          # Expo configuration
└── package.json      # Dependencies
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or newer)
- npm or yarn
- Expo CLI (installed automatically)

### Installation

1. Clone or download this project

2. Install dependencies:
```bash
npm install
```

### Running the App

#### Web (Easiest for development)
```bash
npm run dev
# Press 'w' to open in web browser
```

#### iOS Simulator (macOS only)
```bash
npm run dev
# Press 'i' to open iOS simulator
# Requires Xcode to be installed
```

#### Android Emulator
```bash
npm run dev
# Press 'a' to open Android emulator
# Requires Android Studio to be installed
```

#### Physical Device
```bash
npm run dev
# Scan QR code with Expo Go app
# Download from App Store (iOS) or Play Store (Android)
```

## 🔄 React Web vs React Native

### Quick Comparison Table

| Concept | React Web | React Native |
|---------|-----------|-------------|
| **Container** | `<div>` | `<View>` |
| **Text** | `<p>`, `<span>`, `<h1>` | `<Text>` (all text) |
| **Button** | `<button onClick={...}>` | `<TouchableOpacity onPress={...}>` |
| **Input** | `<input type="text" onChange={...}>` | `<TextInput onChangeText={...}>` |
| **Scrolling** | `<div style={{overflow: 'scroll'}}>` | `<ScrollView>` |
| **Image** | `<img src="...">` | `<Image source={...}>` |
| **Styling** | CSS files, className | StyleSheet, inline styles |
| **Layout** | Flexbox, Grid, Block | Flexbox only (default) |
| **Events** | onClick, onChange | onPress, onChangeText |
| **Navigation** | React Router, `<Link>` | React Navigation |
| **Storage** | localStorage (sync) | AsyncStorage (async) |
| **List** | map() in JSX | FlatList, SectionList |

### Key Differences Explained

#### 1. Components

**Web:**
```jsx
<div className="container">
  <h1>Hello World</h1>
  <button onClick={handleClick}>Click Me</button>
</div>
```

**React Native:**
```jsx
<View style={styles.container}>
  <Text style={styles.title}>Hello World</Text>
  <TouchableOpacity onPress={handlePress}>
    <Text>Click Me</Text>
  </TouchableOpacity>
</View>
```

#### 2. Styling

**Web (CSS):**
```css
.container {
  display: flex;
  background-color: #fff;
  padding: 20px;
}
```

**React Native (StyleSheet):**
```javascript
const styles = StyleSheet.create({
  container: {
    // display: 'flex' is automatic!
    backgroundColor: '#fff',
    padding: 20, // No 'px' - just numbers
  }
});
```

**Key Style Differences:**
- No CSS files - use StyleSheet.create() or inline styles
- Properties use camelCase: `backgroundColor` not `background-color`
- No units: `20` not `20px` (defaults to density-independent pixels)
- Flexbox by default: Every View uses `display: flex`
- Default flex direction: `column` (vertical) instead of `row`
- Limited CSS properties: Only a subset of CSS is supported
- No cascading: Styles don't cascade like in CSS

#### 3. Navigation

**Web (React Router):**
```jsx
// Setup
<BrowserRouter>
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/details/:id" element={<Details />} />
  </Routes>
</BrowserRouter>

// Navigate
import { useNavigate } from 'react-router-dom';
const navigate = useNavigate();
navigate('/details/123');
```

**React Native (React Navigation):**
```jsx
// Setup
<NavigationContainer>
  <Stack.Navigator>
    <Stack.Screen name="Home" component={Home} />
    <Stack.Screen name="Details" component={Details} />
  </Stack.Navigator>
</NavigationContainer>

// Navigate
navigation.navigate('Details', { id: '123' });
```

**Differences:**
- Screen-based, not URL-based (no address bar in mobile apps)
- Stack navigation by default (screens stack on top)
- Native gestures (swipe to go back, etc.)
- Params passed as objects, not URL params

#### 4. Storage

**Web:**
```javascript
// Synchronous
localStorage.setItem('key', 'value');
const value = localStorage.getItem('key');
```

**React Native:**
```javascript
// Asynchronous (returns Promises)
await AsyncStorage.setItem('key', 'value');
const value = await AsyncStorage.getItem('key');
```

#### 5. Event Handlers

| Web | React Native |
|-----|-------------|
| onClick | onPress |
| onChange | onChangeText |
| onSubmit | N/A (handle manually) |
| onFocus | onFocus (same!) |
| onBlur | onBlur (same!) |

## 🎯 Key Concepts

### 1. All React Hooks Work the Same!

Good news! All React hooks work identically in React Native:
- `useState` ✅
- `useEffect` ✅
- `useCallback` ✅
- `useMemo` ✅
- `useContext` ✅
- Custom hooks ✅

```javascript
// Works exactly the same in both web and native!
const [count, setCount] = useState(0);

useEffect(() => {
  console.log('Count changed:', count);
}, [count]);
```

### 2. Component Composition Works the Same

```jsx
// This pattern works identically in web and native
function Card({ children }) {
  return <View style={styles.card}>{children}</View>;
}

// Use it
<Card>
  <Text>Hello</Text>
</Card>
```

### 3. Props Work the Same

```jsx
// Pass props exactly like in React web
<Button
  title="Click Me"
  onPress={handlePress}
  variant="primary"
/>
```

### 4. SafeAreaView (Mobile-Specific)

Mobile devices have notches, status bars, and home indicators. SafeAreaView ensures your content doesn't overlap with these:

```jsx
<SafeAreaView style={styles.container}>
  {/* Your content */}
</SafeAreaView>
```

**Web equivalent:** Not needed, but similar to `padding-top` for fixed headers.

### 5. Platform-Specific Code

You can detect and handle different platforms:

```javascript
import { Platform } from 'react-native';

// Check platform
if (Platform.OS === 'ios') {
  // iOS-specific code
} else if (Platform.OS === 'android') {
  // Android-specific code
} else if (Platform.OS === 'web') {
  // Web-specific code
}

// Or use Platform.select()
const styles = StyleSheet.create({
  container: {
    ...Platform.select({
      ios: { paddingTop: 20 },
      android: { paddingTop: 25 },
      web: { paddingTop: 0 },
    })
  }
});
```

### 6. Dimensions API

Get screen dimensions (like `window.innerWidth/innerHeight` in web):

```javascript
import { Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');
```

### 7. Responsive Design

Unlike web (which uses media queries), React Native uses:
- Dimensions API
- Flexbox with percentage values
- Libraries like `react-native-responsive-screen`

```javascript
const { width } = Dimensions.get('window');
const isSmallDevice = width < 375;
```

## 📁 Folder Structure Explained

### `/src/components/`
Reusable UI components that can be used across multiple screens.

**Examples:**
- `Button.tsx` - Custom button with variants
- `Card.tsx` - Container with shadow and padding

**Web equivalent:** Like a `components/` folder in React web apps.

### `/src/screens/`
Screen components represent different "pages" in your app.

**Examples:**
- `HomeScreen.tsx` - Counter example with useState
- `DetailsScreen.tsx` - Shows navigation and props
- `SettingsScreen.tsx` - AsyncStorage example

**Web equivalent:** Like `pages/` or route components in React Router.

### `/src/navigation/`
Navigation configuration and setup.

**Examples:**
- `RootNavigator.tsx` - Main navigation container

**Web equivalent:** Like your React Router setup file.

### `/src/hooks/`
Custom React hooks for reusable logic.

**Examples:**
- `useAsyncStorage.ts` - Hook for persistent storage

**Web equivalent:** Same as custom hooks in React web!

### `/src/utils/`
Utility functions and helpers.

**Examples:**
- `formatting.ts` - Date, number formatting
- `dimensions.ts` - Screen dimension helpers

**Web equivalent:** Same as utils in React web!

### `/src/types/`
TypeScript type definitions and interfaces.

**Examples:**
- `navigation.ts` - Navigation types

**Web equivalent:** Same as types folder in TypeScript web projects.

## 🧪 Testing

### Testing on Different Platforms

#### Web
Most convenient for rapid development:
```bash
npm run dev
# Press 'w' for web
```
Opens in your browser at `http://localhost:8081`

#### iOS Simulator (macOS only)

**Requirements:**
- macOS
- Xcode (install from App Store)
- Xcode Command Line Tools

**Steps:**
1. Install Xcode
2. Open Xcode at least once to complete setup
3. Run: `npm run dev`
4. Press `i` to open iOS simulator

#### Android Emulator

**Requirements:**
- Android Studio
- Android SDK
- Android Emulator (AVD)

**Steps:**
1. Install Android Studio
2. Set up an Android Virtual Device (AVD)
3. Start the emulator from Android Studio
4. Run: `npm run dev`
5. Press `a` to connect to Android

#### Physical Device

**Steps:**
1. Install Expo Go app on your phone
   - iOS: [App Store](https://apps.apple.com/app/expo-go/id982107779)
   - Android: [Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)
2. Run: `npm run dev`
3. Scan QR code with:
   - iOS: Camera app
   - Android: Expo Go app

### Type Checking

Run TypeScript type checking:
```bash
npm run typecheck
```

### Linting

Check code quality:
```bash
npm run lint
```

## 📱 What Each Screen Demonstrates

### HomeScreen
- **Counter example** - useState (works same as web!)
- **View vs div** - Basic layout components
- **Text vs HTML text elements** - All text must be in Text component
- **StyleSheet vs CSS** - How styling works
- **TouchableOpacity vs button** - Touch interactions
- **ScrollView vs overflow scroll** - Scrollable content
- **Navigation** - How to navigate between screens

### DetailsScreen
- **Route parameters** - Receiving data from navigation
- **Navigation methods** - goBack(), navigate(), etc.
- **Type-safe navigation** - TypeScript types for routes
- **Comparison with React Router** - Side-by-side examples

### SettingsScreen
- **AsyncStorage** - Persistent storage (like localStorage)
- **Custom hooks** - useAsyncStorage hook
- **TextInput** - Text input fields (like input in web)
- **Switch** - Toggle switches (like checkbox)
- **Platform API** - Detecting iOS/Android/Web
- **Alert API** - Native dialogs (like window.alert)

## 🎓 Learning Path

### For React Web Developers

1. **Start with HomeScreen** - Understand basic components and styling
2. **Review navigation** - See how it compares to React Router
3. **Check out DetailsScreen** - Learn about passing data
4. **Explore SettingsScreen** - Understand async storage and forms
5. **Read component files** - See how components are built
6. **Study the hooks** - Custom hooks work the same!
7. **Review utilities** - Pure JavaScript, works everywhere

### Key Takeaways

✅ **Same:** React hooks, component composition, props, state management
❌ **Different:** Components (View vs div), styling (StyleSheet vs CSS), navigation, storage

## 🔗 Additional Resources

### Official Documentation
- [React Native Docs](https://reactnative.dev/docs/getting-started)
- [Expo Docs](https://docs.expo.dev/)
- [React Navigation](https://reactnavigation.org/docs/getting-started)

### Learning Resources
- [React Native Express](https://www.reactnative.express/) - Great tutorial
- [React Native School](https://www.reactnativeschool.com/) - Video tutorials
- [Expo Examples](https://github.com/expo/examples) - Sample projects

### Component Libraries
- [React Native Paper](https://reactnativepaper.com/) - Material Design
- [React Native Elements](https://reactnativeelements.com/) - Cross-platform UI
- [NativeBase](https://nativebase.io/) - Universal components

### Development Tools
- [React Native Debugger](https://github.com/jhen0409/react-native-debugger)
- [Reactotron](https://github.com/infinitered/reactotron) - Inspector
- [Flipper](https://fbflipper.com/) - Debugging platform

## 💡 Tips for Web Developers

1. **Think in components, not pages** - Same as modern React web
2. **Flexbox is your friend** - It's the only layout system
3. **No CSS cascade** - Styles are more explicit
4. **AsyncStorage is async** - Unlike localStorage
5. **Use SafeAreaView** - Avoid notches and status bars
6. **Test on real devices** - Simulators don't catch everything
7. **Read error messages** - React Native has helpful errors
8. **Use TypeScript** - Type safety is even more valuable
9. **Start with Expo** - Easier than bare React Native
10. **Web debugging works** - Use Chrome DevTools!

## 🤔 Common Questions

### Can I use npm packages?
Yes! Most React and JavaScript packages work. Check if they use browser-specific APIs (DOM, window, etc.).

### Can I use CSS?
No traditional CSS files, but you can use:
- StyleSheet.create() (recommended)
- Inline styles
- Styled Components (library)
- Emotion (library)

### How do I make API calls?
Use `fetch` - it works the same as in web!

```javascript
const response = await fetch('https://api.example.com/data');
const data = await response.json();
```

### Can I use React Context?
Yes! Context API works identically to React web.

### What about animations?
React Native has built-in Animated API, or use:
- Reanimated (recommended)
- Lottie (for complex animations)
- React Native Animated

### Can I build for web too?
Yes! Expo supports web out of the box. Most code is shared across platforms.

## 🚀 Next Steps

1. **Explore the code** - Read through each file and the comments
2. **Make changes** - Modify styles, add features, break things!
3. **Add a new screen** - Practice navigation
4. **Try platform-specific code** - Use Platform API
5. **Build something** - Best way to learn is by doing
6. **Join communities** - React Native Community, Expo Discord

## 📝 License

This project is for educational purposes. Feel free to use and modify as needed!

---

**Happy coding!** 🎉

If you have questions or find issues, remember that React Native has a great community and extensive documentation. The concepts you know from React web will serve you well in React Native!
