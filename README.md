This is a new [**React Native**](https://reactnative.dev) project, bootstrapped using [`@react-native-community/cli`](https://github.com/react-native-community/cli).

# Getting Started

> **Note:** The project is configured for **Yarn**. Please use `yarn` commands instead of `npm`.

## Step 1: Install dependencies

Run the following command once to install all project packages:

```sh
yarn install
```

## Step 2: Start Metro

First, you will need to run **Metro**, the JavaScript build tool for React Native.

To start the Metro dev server, run the following command from the root of your React Native project:

```sh
yarn start
```

## Step 3: Build and run your app

With Metro running, open a new terminal window/pane from the root of your React Native project, and use one of the following commands to build and run your Android or iOS app:

### Android

```sh
yarn android
```

## Make sure Backend is running
link: https://github.com/rohit21755/PPay_assignment_backend

### What I have done?

## Part 1: Core Features Implementation ✅

### 1. Web Scraping & Price Extraction
- **Product Title Extraction**: Implemented JavaScript injection to extract product titles from Flipkart product pages using DOM selectors (`h1._1i2djtdx`)
- **Price Scraping**: Added logic to extract "wow deal" prices from Flipkart product pages using price selectors (`div.r-173mn98`)
- **URL Validation**: Implemented proper URL parsing to detect Flipkart product pages (`/p/` or `/product/` paths)
- **Error Handling**: Added comprehensive error handling for scraping failures and invalid data

### 2. API Integration
- **POST /api/prices**: Implemented price posting functionality with proper data formatting
  - Product title sanitization (removes special characters, replaces spaces with underscores)
  - Price data cleaning (removes ₹ symbol and commas)
  - Proper error handling and response validation
- **GET /api/prices/:productTitle**: Implemented data fetching for display
  - Fetches flipkartPrice, wowDealPrice, productImgUri, and savingsPercentage
  - Handles null wowDealPrice scenarios
  - Calculates savings percentage dynamically

### 3. Bottom Sheet Component
- **Automatic Display**: Bottom sheet appears automatically on Flipkart product pages only
- **Page Detection**: Hides on non-product pages using URL validation
- **2-Minute Countdown**: Implemented auto-hide timer with visual countdown display
- **Loading States**: Added loading spinner and "Finding the best deal..." message
- **Error Handling**: Displays error messages when scraping or API calls fail
- **Design Consistency**: Matches Figma design with proper styling and layout

## Part 2: Bug Fixes and Performance Issues ✅

### 1. Functional Bugs Fixed
- **Broken Logo & Category Images**: 
  - Created `RImage` component with fallback to local placeholder image
  - Added error handling for failed image loads
  - Implemented proper image loading states
- **Modal WebView Dismissal**: 
  - Fixed Android back button handling using `BackHandler.addEventListener`
  - Added proper cleanup and state management
  - Ensured WebView closes and returns to Explore screen correctly

### 2. Performance Issues Fixed
- **Inefficient List Rendering**: 
  - Replaced ScrollView with optimized `SectionList` for better performance
  - Added virtualization with `initialNumToRender`, `windowSize`, `maxToRenderPerBatch`
  - Implemented `removeClippedSubviews` for memory optimization
- **Un-memoized Child Components**: 
  - Wrapped `EcomTile` and `LatestPurchasesTile` with `React.memo()`
  - Used `useMemo` for merchant data and sections to prevent unnecessary re-renders
  - Optimized search functionality to only re-render relevant components

## Part 3: Additional Optimizations ✅

### Performance Enhancements
- **Explore Screen Loading**: Optimized with virtualized lists and memoization
- **Component Re-rendering**: Fixed duplicate categories issue through proper memoization
- **Memory Management**: Added proper cleanup for timers and event listeners

### Functional Improvements
- **Product Removal**: Fixed bug in "See what others are buying" section
  - Proper state management for product removal
  - Correct array manipulation without mutations
  - Added proper key handling for list items

## Technical Implementation Details

### Key Components
- **ExploreScreen**: Main screen with WebView integration and bottom sheet
- **EcomTile**: Merchant tile with category grid and WebView modal
- **LatestPurchasesTile**: Product recommendations with removal functionality
- **RImage**: Remote image component with fallback handling
- **apiService**: API integration for price posting and fetching

### State Management
- Proper useState and useRef usage for component state
- useCallback for performance optimization
- useMemo for expensive calculations
- useEffect for cleanup and side effects

### Error Handling
- Comprehensive try-catch blocks for API calls
- User-friendly error messages
- Graceful fallbacks for failed operations
- Proper loading states throughout the app