# 📋 React Web vs React Native Cheat Sheet

Quick reference for React web developers learning React Native.

## 🧩 Components

| Web (HTML) | React Native | Notes |
|-----------|--------------|-------|
| `<div>` | `<View>` | Container element |
| `<span>`, `<p>`, `<h1>` | `<Text>` | ALL text must be in Text |
| `<img>` | `<Image>` | Different source prop |
| `<button>` | `<TouchableOpacity>` | Or Pressable |
| `<input>` | `<TextInput>` | Different event names |
| `<textarea>` | `<TextInput multiline>` | Use multiline prop |
| `<select>` | `<Picker>` | Requires @react-native-picker |
| `<ul>`, `<ol>` | `<FlatList>` | Optimized for long lists |
| `<a>` | `<Text onPress>` | No href, use onPress |
| `<iframe>` | `<WebView>` | Requires react-native-webview |

## 🎨 Styling

| CSS | React Native StyleSheet | Example |
|-----|------------------------|---------|
| `background-color` | `backgroundColor` | `backgroundColor: '#fff'` |
| `font-size: 16px` | `fontSize: 16` | No units needed |
| `padding: 10px 20px` | `paddingVertical: 10, paddingHorizontal: 20` | Separate properties |
| `border: 1px solid black` | `borderWidth: 1, borderColor: 'black'` | Separate properties |
| `display: flex` | Automatic | Every View is flex |
| `flex-direction: row` | `flexDirection: 'row'` | Default is 'column' |
| `justify-content: center` | `justifyContent: 'center'` | Same values |
| `align-items: center` | `alignItems: 'center'` | Same values |
| `box-shadow` | `shadowColor`, `shadowOffset`, etc. | iOS only, use elevation for Android |
| `opacity: 0.5` | `opacity: 0.5` | Same! |
| `transform: rotate(45deg)` | `transform: [{ rotate: '45deg' }]` | Array of objects |
| `z-index: 10` | `zIndex: 10` | Same! |

### CSS Units → React Native

| CSS | React Native |
|-----|-------------|
| `10px` | `10` (density-independent pixels) |
| `50%` | `'50%'` (string for percentages) |
| `1em` | Not supported |
| `1rem` | Not supported |
| `10vh` | Use Dimensions API |
| `10vw` | Use Dimensions API |

## 🎯 Events

| Web | React Native | Example |
|-----|--------------|---------|
| `onClick` | `onPress` | `<TouchableOpacity onPress={...}>` |
| `onChange` | `onChangeText` | `<TextInput onChangeText={...}>` |
| `onSubmit` | Manual handling | No form submit |
| `onFocus` | `onFocus` | Same! |
| `onBlur` | `onBlur` | Same! |
| `onMouseEnter` | N/A | Use touch events |
| `onMouseLeave` | N/A | Use touch events |
| `onKeyPress` | `onKeyPress` | Different implementation |
| `onScroll` | `onScroll` | Works on ScrollView |

## 🧭 Navigation

### React Router (Web)

```jsx
// Setup
<BrowserRouter>
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/user/:id" element={<User />} />
  </Routes>
</BrowserRouter>

// Navigate
const navigate = useNavigate();
navigate('/user/123');

// Get params
const { id } = useParams();

// Go back
navigate(-1);
```

### React Navigation (Native)

```jsx
// Setup
<NavigationContainer>
  <Stack.Navigator>
    <Stack.Screen name="Home" component={Home} />
    <Stack.Screen name="User" component={User} />
  </Stack.Navigator>
</NavigationContainer>

// Navigate
navigation.navigate('User', { id: '123' });

// Get params
const { id } = route.params;

// Go back
navigation.goBack();
```

## 💾 Storage

### localStorage (Web)

```javascript
// Synchronous
localStorage.setItem('key', 'value');
const value = localStorage.getItem('key');
localStorage.removeItem('key');
localStorage.clear();
```

### AsyncStorage (Native)

```javascript
// Asynchronous (returns Promises)
await AsyncStorage.setItem('key', 'value');
const value = await AsyncStorage.getItem('key');
await AsyncStorage.removeItem('key');
await AsyncStorage.clear();
```

## 📦 State Management

### ✅ Works the Same

```javascript
// All these work identically in web and native!
const [state, setState] = useState(initialState);
useEffect(() => { /* ... */ }, [deps]);
const memoized = useMemo(() => compute(), [deps]);
const callback = useCallback(() => { /* ... */ }, [deps]);
const context = useContext(MyContext);
const ref = useRef(initialValue);
```

## 🖼️ Images

### Web

```jsx
<img
  src="https://example.com/image.jpg"
  alt="Description"
  style={{ width: 300, height: 200 }}
/>

// Local image
<img src="/assets/logo.png" alt="Logo" />
```

### React Native

```jsx
<Image
  source={{ uri: 'https://example.com/image.jpg' }}
  style={{ width: 300, height: 200 }}
/>

// Local image (require)
<Image source={require('./assets/logo.png')} />
```

## 🎭 Conditional Rendering

### ✅ Works the Same

```jsx
// Both web and native
{condition && <Component />}
{condition ? <ComponentA /> : <ComponentB />}
{items.map(item => <Item key={item.id} {...item} />)}
```

## 📱 Platform-Specific Code

### Not needed in web, but in React Native:

```javascript
import { Platform } from 'react-native';

// Check platform
if (Platform.OS === 'ios') {
  // iOS code
} else if (Platform.OS === 'android') {
  // Android code
} else if (Platform.OS === 'web') {
  // Web code
}

// Select by platform
const padding = Platform.select({
  ios: 10,
  android: 15,
  web: 5,
});

// Style per platform
const styles = StyleSheet.create({
  container: {
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOpacity: 0.3,
      },
      android: {
        elevation: 5,
      },
    })
  }
});
```

## 📐 Layout

### Flexbox Defaults

| Property | Web Default | RN Default |
|----------|------------|-----------|
| `display` | block/inline | flex |
| `flexDirection` | row | column |
| `alignContent` | stretch | flex-start |
| `flexShrink` | 1 | 0 |

### Position

| Web | React Native |
|-----|-------------|
| `position: static` | Not supported |
| `position: relative` | `position: 'relative'` ✅ |
| `position: absolute` | `position: 'absolute'` ✅ |
| `position: fixed` | Not supported |
| `position: sticky` | Not supported |

## 🎨 Shadows

### Web (box-shadow)

```css
.element {
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}
```

### React Native (iOS)

```javascript
{
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.1,
  shadowRadius: 4,
}
```

### React Native (Android)

```javascript
{
  elevation: 3, // Single number
}
```

## 🔄 Animations

### Web

```css
.element {
  transition: all 0.3s ease;
}

/* Or keyframes */
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}
```

### React Native

```javascript
import { Animated } from 'react-native';

const fadeAnim = new Animated.Value(0);

Animated.timing(fadeAnim, {
  toValue: 1,
  duration: 300,
  useNativeDriver: true,
}).start();
```

## 📝 Forms

### Web

```jsx
<form onSubmit={handleSubmit}>
  <input
    type="text"
    value={value}
    onChange={(e) => setValue(e.target.value)}
  />
  <button type="submit">Submit</button>
</form>
```

### React Native

```jsx
<View>
  <TextInput
    value={value}
    onChangeText={setValue}
  />
  <TouchableOpacity onPress={handleSubmit}>
    <Text>Submit</Text>
  </TouchableOpacity>
</View>
```

## 🎯 Scrolling

### Web

```jsx
<div style={{
  height: '100vh',
  overflowY: 'scroll'
}}>
  {/* content */}
</div>
```

### React Native

```jsx
<ScrollView style={{ flex: 1 }}>
  {/* content */}
</ScrollView>

// For long lists, use FlatList
<FlatList
  data={items}
  renderItem={({ item }) => <Item {...item} />}
  keyExtractor={item => item.id}
/>
```

## 🌐 API Calls

### ✅ Works the Same

```javascript
// fetch works identically!
const response = await fetch('https://api.example.com/data');
const data = await response.json();

// axios works too
import axios from 'axios';
const { data } = await axios.get('https://api.example.com/data');
```

## 📱 Device Info

### Web

```javascript
window.innerWidth
window.innerHeight
navigator.userAgent
```

### React Native

```javascript
import { Dimensions, Platform } from 'react-native';

const { width, height } = Dimensions.get('window');
Platform.OS // 'ios', 'android', 'web'
Platform.Version
```

## 🎨 Styling Methods

| Method | Web | React Native |
|--------|-----|--------------|
| External CSS | ✅ | ❌ |
| CSS Modules | ✅ | ❌ |
| Inline styles | ✅ | ✅ |
| StyleSheet | ❌ | ✅ (Recommended) |
| Styled Components | ✅ | ✅ (with library) |
| Tailwind | ✅ | Nativewind |

## 🚨 Common Gotchas

### Web developers watch out for:

1. **No CSS files** - Use StyleSheet.create()
2. **Text must be in Text** - Can't put text directly in View
3. **No className** - Use style prop
4. **No onClick** - Use onPress
5. **No pixels** - Just numbers (16 not '16px')
6. **flexDirection: 'column' by default** - Web is 'row'
7. **No CSS cascade** - Styles don't inherit
8. **Async storage** - Not synchronous like localStorage
9. **No HTML elements** - Use RN components
10. **No window or document** - Use RN APIs

## ✅ What's the Same?

1. ✅ React hooks
2. ✅ Component composition
3. ✅ Props and children
4. ✅ State management
5. ✅ Context API
6. ✅ fetch API
7. ✅ Conditional rendering
8. ✅ Lists with map()
9. ✅ Most npm packages
10. ✅ TypeScript

## 🎯 Quick Translation

| Web Concept | React Native Equivalent |
|------------|-------------------------|
| HTML | React Native Components |
| CSS | StyleSheet |
| onClick | onPress |
| className | style |
| div | View |
| span/p/h1 | Text |
| img | Image |
| input | TextInput |
| button | TouchableOpacity |
| React Router | React Navigation |
| localStorage | AsyncStorage |
| CSS Media Queries | Dimensions API |
| window.innerWidth | Dimensions.get('window').width |

## 📚 Learn More

- **Components:** [React Native Docs - Components](https://reactnative.dev/docs/components-and-apis)
- **Styling:** [React Native Docs - Style](https://reactnative.dev/docs/style)
- **Navigation:** [React Navigation Docs](https://reactnavigation.org/)

---

**Remember:** If it doesn't touch the UI, it works the same as web! 🎉
