// @ts-nocheck
// @ts-nocheck
import React, { useState, useRef, useCallback, useEffect, useMemo } from 'react';
import {
  ScrollView,
  View,
  Text,
  StyleSheet,
  Pressable,
  Modal,
  ImageBackground,
  Image,
  ActivityIndicator,
  BackHandler,
  FlatList,
  SectionList
} from 'react-native';
import SwipeToPay from '../components/Swipe';
import WebView from 'react-native-webview';
import Background from '../components/Background';
import SearchBar from '../components/SearchBar';
import EcomTile from '../components/EcomTile';
import LatestPurchasesTile from '../components/LatestPurchasesTile';
import {
  BottomSheetModal,
  BottomSheetView,
  BottomSheetModalProvider,
} from '@gorhom/bottom-sheet';
import { postData, fetchData } from '../services/apiService';

// ---------- mock data ---------- //
const MOCK_MERCHANTS = [
  {
    id: 'flipkart',
    name: 'Flipkart',
    logoUrl:
      'https://www.google.com/url?sa=i&url=https%3A%2F%2Fin.pinterest.com%2Fpin%2Fflipkart-logo-png-images--850547079633661907%2F&psig=AOvVaw08MSXC-TTcdes9F2TB-q1D&ust=1753611827273000&source=images&cd=vfe&opi=89978449&ved=0CBUQjRxqFwoTCIDijaKn2o4DFQAAAAAdAAAAABAE',
    websiteUrl: 'https://www.flipkart.com',
    categories: [
      {
        title: 'Mobiles',
        imageUrl: 'https://img.icons8.com/fluency/96/000000/iphone-x1.png',
        productPageUrl: 'https://www.flipkart.com/mobile-phones-store',
      },
      {
        title: 'Fashion',
        imageUrl:
          'https://photo-cdn2.icons8.com/5-TM0TBn2MG_IrbA7Pn5I9ZbCV2t8i-WmyZNh6m3nKE/rs:fit:576:385/czM6Ly9pY29uczgu/bW9vc2UtcHJvZC5h/c3NldHMvYXNzZXRz/L3NhdGEvb3JpZ2lu/YWwvNzkzLzhhMTIw/Mjg5LWIyMmItNGI1/Yy05ZWQzLWZlZDVh/YzE0MDRjZC5qcGc.webp',
        productPageUrl: 'https://www.flipkart.com/clothing/pr?sid=2oq',
      },
      {
        title: 'Electronics',
        imageUrl: 'https://img.icons8.com/fluency/96/000000/laptop.png',
        productPageUrl:
          'https://www.flipkart.com/flipkart-electronics-new-store',
      },
      {
        title: 'Home',
        imageUrl: 'https://img.icons8.com/fluency/96/000000/sofa.png',
        productPageUrl: 'https://www.flipkart.com/furniture-store',
      },
      {
        title: 'Beauty',
        imageUrl:
          'https://photo-cdn2.icons8.com/4vvSfsIqLqnZk9FRQx-5gU4hNZ8PMElu0ufJB63oEQY/rs:fit:576:385/czM6Ly9pY29uczgu/bW9vc2UtcHJvZC5h/c3NldHMvYXNzZXRz/L3NhdGEvb3JpZ2lu/YWwvNDMyL2MwZDhi/NWI5LTFmZmItNGNh/Yy05YTg0LTY3NGRi/ZjQxZTFkYS5qcGc.webp',
        productPageUrl:
          'https://www.flipkart.com/beauty-and-personal-care/pr?sid=t06',
      },
      {
        title: 'Toys',
        imageUrl: 'https://img.icons8.com/fluency/96/000000/teddy-bear.png',
        productPageUrl: 'https://www.flipkart.com/toys-online-store',
      },
    ],
  },
];

const MOCK_PRODUCTS = [
  {
    id: 1,
    title: 'iPhone 14',
    imageUrl: 'https://m.media-amazon.com/images/I/61BGE6iu4AL._AC_UY218_.jpg',
    price: 79999,
    productPageUrl:
      'https://www.flipkart.com/apple-iphone-14-starlight-128-gb/p/itm3485a56f6e676?pid=MOBGHWFHABH3G73H',
  },
  {
    id: 2,
    title: 'Nike Sneakers',
    imageUrl:
      'https://static.nike.com/a/images/t_PDP_936_v1/f_auto,q_auto:eco/44f222ab-96b6-43b9-82e7-9a1bd888611d/NIKE+COURT+VISION+LO.png',
    price: 4599,
    productPageUrl:
      'https://www.flipkart.com/nike-blazer-low-platform-sneakers-women/p/itm23e5c1871e94d?pid=SHOGTHZ23WDFHHYM',
  },
  {
    id: 3,
    title: 'Dell Laptop',
    imageUrl:
      'https://5.imimg.com/data5/ND/GA/MY-44419499/dell-mini-laptop.jpg',
    price: 55999,
    productPageUrl:
      'https://www.flipkart.com/dell-latitude-3440-2024-intel-core-i3-12th-gen-1215u-8-gb-512-gb-ssd-windows-11-pro-business-laptop/p/itm7f265faf0871e?pid=COMH5G3F8BGPNY9N',
  },
  {
    id: 4,
    title: 'Wrist Watch',
    imageUrl:
      'https://www.vaerwatches.com/cdn/shop/files/38-wristWrist-Shot-Lime.jpg?v=1712715073&width=600',
    price: 2499,
    productPageUrl:
      'https://www.flipkart.com/lorenz-mk-4087r-date-dial-analog-watch-blue-magnetic-lock-strap-men/p/itm50682d1116646?pid=WATGZDGQF8GYFA5Y',
  },
];

// Memoized EcomTile and LatestPurchasesTile to prevent unnecessary re-renders
const MemoizedEcomTile = React.memo(EcomTile);
const MemoizedLatestPurchasesTile = React.memo(LatestPurchasesTile);

const ExploreScreen = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [products, setProducts] = useState(MOCK_PRODUCTS);
  const [webUri, setWebUri] = useState(null);
  const webViewRef = useRef(null);
  const bottomSheetModalRef = useRef<BottomSheetModal>(null);
  const [productUrl, setProductUrl] = useState("");
  const [timer, setTimer] = useState(120); // 2 minutes in seconds
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const [fetchedProductData, setFetchedProductData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const merchantData = useMemo(() => MOCK_MERCHANTS, []);
 
  const sections = useMemo(() => [
    {
      title: 'Merchants',
      data: merchantData,
      key: 'merchants',
      renderItem: ({ item }) => (
        <MemoizedEcomTile
          merchant={item}
          onPress={() => {
            setWebUri('https://www.flipkart.com');
          }}
        />
      )
    },
    {
      title: 'LatestPurchases',
      data: [products],
      key: 'latestPurchase',
      renderItem: ({ item }) => (
        <MemoizedLatestPurchasesTile
          products={item}
          onRemove={id => {
            const index = products.findIndex(p => p.id === id);
            if (index !== -1) {
              const newList = [...products];
              newList.splice(index, 1);
              setProducts(newList);
            }
          }}
        />
      )
    }
  ], [merchantData, products]);
  const handlePresentModalPress = useCallback(() => {
    bottomSheetModalRef.current?.present();
    setTimer(120);
    if (timerRef.current) clearInterval(timerRef.current);
  
    timerRef.current = setInterval(() => {
      setTimer(prev => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          bottomSheetModalRef.current?.close();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  }, []);
  const handleSheetChanges = useCallback((index: number) => {
    if (index < 0 && timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const onSubmitSearch = () => {
    setWebUri('https://www.flipkart.com/search?q=' + searchQuery);
    setSearchQuery('');
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, []);
  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      () => {
        if (webUri) {
          setWebUri(null);
          return true;
        }
        return false;
      }
    );

    return () => backHandler.remove();
  }, [webUri])

  const checkProductPage = useCallback((url) => {
    const parsedUrl = new URL(String(url.url));
    const rightDomain = parsedUrl.hostname.includes('flipkart.com');
    const isProductPage = parsedUrl.pathname.includes('/p/') || parsedUrl.pathname.includes('/product/');
    
    if (rightDomain && isProductPage) {
      setProductUrl(url.url);
      setLoading(true); 
      setFetchedProductData(null);
      setError(null);
      
      const jsToInject = `
        setTimeout(() => {
          try {
            // --- Get product title ---
            const titleEl = document.querySelector('h1._1i2djtdx');
            let productTitle = '';
            if (titleEl) {
              productTitle = titleEl.innerText.trim();
            }

            // --- Get product price ---
            let wowDealPrice = '';
            const priceEls = document.querySelectorAll('div.r-173mn98');
            priceEls.forEach(el => {
              const txt = el.textContent.trim();
              if (txt.startsWith('₹')) {
                wowDealPrice = txt;
              }
            });

            // Send both back to React Native
            window.ReactNativeWebView.postMessage(JSON.stringify({
              productTitle,
              wowDealPrice
            }));
          } catch (err) {
            window.ReactNativeWebView.postMessage(JSON.stringify({ error: err.message }));
          }
        }, 1500);
        true;
      `;

      webViewRef.current?.injectJavaScript(jsToInject);
    }
  }, []);

  function makeApiFriendlyTitle(title) {
    return title
      .replace(/[^a-zA-Z0-9 ]/g, '') 
      .trim()                         
      .replace(/\s+/g, '_');          
  }

  const sendAndGetData = async(data) => {
    try {
      if (data.error) {
        throw new Error(data.error);
      }

      if (!data.productTitle || !data.wowDealPrice) {
        throw new Error('Could not extract product information');
      }

      handlePresentModalPress(); // Show the bottom sheet with loading state
      
      let cleanedTitle = makeApiFriendlyTitle(data.productTitle);
      if (cleanedTitle.length > 20) {
        cleanedTitle = cleanedTitle.slice(0, 20);
      }
      
      const apiData = {
        productTitle: cleanedTitle,
        wowDealPrice: data.wowDealPrice.replace(/[₹,]/g, ''),
        productUrl: productUrl
      };
    
      await postData(apiData); 
      await fetchData(cleanedTitle, setFetchedProductData); 
    } catch (err) {
      setError(err.message || 'Failed to fetch product data');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Background>
      <SectionList
        sections={sections}
        keyExtractor={(item, index) => item.id || index.toString()}
        ListHeaderComponent={
          <>
            <HeaderSection />
            <SearchBar
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholder="Search products, categories, ..."
              onSubmit={onSubmitSearch}
            />
          </>
        }
        stickySectionHeadersEnabled={false}
        renderSectionHeader={({ section: { title } }) => null}
        initialNumToRender={2}
        windowSize={5}
        maxToRenderPerBatch={2}
        updateCellsBatchingPeriod={50}
        removeClippedSubviews={true}
      />

      {/* WebView modal */}
      <Modal visible={!!webUri} animationType="slide" onRequestClose={() => setWebUri(null)}>
        <BottomSheetModalProvider>
          <View style={{ flex: 1 }}>
            <Pressable style={styles.closeBtn} onPress={() => setWebUri(null)}>
              <Text style={styles.closeText}>✕</Text>
            </Pressable>
            {webUri && (
              <WebView
                ref={webViewRef}
                source={{ uri: webUri }}
                startInLoadingState
                onNavigationStateChange={checkProductPage}
                onMessage={(event) => {
                  try {
                    const data = JSON.parse(event.nativeEvent.data);
                    sendAndGetData(data);
                  } catch (error) {
                    console.error('Failed to parse WebView message:', error);
                    setError('Failed to process product data');
                    setLoading(false);
                  }
                }}
              />
            )}
          </View>
          <BottomSheetModal
            backgroundStyle={{backgroundColor: '#1A1A1A'}}
            ref={bottomSheetModalRef}
            onChange={handleSheetChanges}
            snapPoints={['60%']}
          >
            <BottomSheetView style={{ padding: 20 }}>
              <View style={{ flexDirection: 'row', justifyContent: 'flex-end' }}>
                <View style={{
                  backgroundColor:'#FFEC89',
                  borderRadius: 20,
                  paddingVertical: 6,
                  paddingHorizontal: 16
                }}>
                  <Text style={{ fontSize: 16, fontWeight: 'bold' }}>
                    {formatTime(timer)}
                  </Text>
                </View>
              </View>

              <ImageBackground
  source={require("../assets/Union.png")}
  resizeMode="contain"
  style={{ 
    width: '100%', 
    aspectRatio: 1.5, 
    alignItems: 'center', 
    justifyContent: 'center',
    marginTop: 20
  }}
>
  {loading ? (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ color: 'black', fontSize: 18, fontWeight: 'bold', marginBottom: 16 }}>
        Loading
      </Text>
      <ActivityIndicator size="large" color="#FFD700" />
      <Text style={{ color: 'black', marginTop: 16 }}>Finding the best deal...</Text>
    </View>
  ) : error ? (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ color: 'black', textAlign: 'center' }}>{error}</Text>
    </View>
  ) : fetchedProductData ? (
    <>
      {/* Flipkart Price */}
      <View style={{
        width: '90%',
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingTop: 48,
        alignSelf: 'center'
      }}>
        <Text style={{ fontSize:14, fontWeight: '600', color: 'black' }}>Flipkart Price</Text>
        <Text style={{ fontSize:14, fontWeight: '600', color: 'black' }}>
          {fetchedProductData.flipkartPrice}
        </Text>
      </View>

      {/* Line */}
      <View
        style={{
          height: 1,
          backgroundColor: '#ccc',
          width: '90%',
          alignSelf: 'center',
          marginVertical: 12
        }}
      />

      {/* PiePay Price */}
      <View style={{ width: '90%', alignSelf: 'center' }}>
        <Text style={{ fontSize:18, fontWeight: '600', color: 'black' }}>PiePay Price</Text>
      </View>

      {/* Price, Savings, and Image Row */}
      <View style={{ 
        width: '90%', 
        flexDirection: 'row', 
        alignItems: 'center', 
        justifyContent: 'space-between',
        alignSelf: 'center',
        paddingLeft: 17
      }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <Text style={{ fontSize: 28, fontWeight: "600", color: 'black' }}>
            ₹{fetchedProductData.wowDealPrice}
          </Text>
          <View style={{
            backgroundColor: 'white',
            paddingVertical: 2,
            paddingHorizontal: 5,
            borderRadius: 24
          }}>
            <Text style={{ fontWeight: "700" }}>
              {fetchedProductData.savingsPercentage}%
            </Text>
          </View>
        </View>
        <Image
          source={{ uri: fetchedProductData.productImgUrl }}
          style={{ width: 50, height: 50, borderRadius: 8 }}
        />
      </View>
    </>
  ) : (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ color: 'white' }}>No product data available</Text>
    </View>
  )}
</ImageBackground>

              {fetchedProductData && !loading && (
                <SwipeToPay />
              )}
            </BottomSheetView>
          </BottomSheetModal>
        </BottomSheetModalProvider>
      </Modal>
    </Background>
  );
};

export default ExploreScreen;

// ---------------- internal components ---------------- //
const HeaderSection = () => {
  return (
    <View style={headerStyles.container}>
      <Text style={headerStyles.welcomeText}>Welcome!</Text>
    </View>
  );
};

const headerStyles = StyleSheet.create({
  container: {
    marginTop: 20,
    paddingHorizontal: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  contentContainer: {
    flex: 1,
    padding: 36,
    alignItems: 'center',
    backgroundColor:'#1A1A1A'
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: '700',
    color: '#212121',
  },
  walletBtn: {
    height: 36,
    width: 36,
    borderRadius: 18,
    backgroundColor: '#F1F1F1',
    justifyContent: 'center',
    alignItems: 'center',
  },
  walletText: {
    fontSize: 18,
    fontWeight: '700',
  },
});

const styles = StyleSheet.create({
  closeBtn: {
    position: 'absolute',
    zIndex: 2,
    top: 40,
    right: 20,
    backgroundColor: 'rgba(0,0,0,0.6)',
    borderRadius: 16,
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeText: {
    color: '#FFF',
    fontSize: 18,
  },
});