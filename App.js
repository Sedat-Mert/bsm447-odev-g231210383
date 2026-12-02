import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Image,
  Pressable,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const PRODUCTS_URL =
  'https://dummyjson.com/products/category/sports-accessories';

const PRODUCT_TEXT = {
  137: {
    name: 'Amerikan Futbolu Topu',
    description:
      'Amerikan futbolu maçlarında kullanılan klasik bir toptur. Atma ve yakalama için tasarlanmıştır ve bu sporun temel ekipmanlarından biridir.',
  },
  138: {
    name: 'Beyzbol Topu',
    description:
      'Beyzbol maçlarında kullanılan standart bir toptur. Dayanıklı deri kaplamasıyla atış, vuruş ve saha savunması için tasarlanmıştır.',
  },
  139: {
    name: 'Beyzbol Eldiveni',
    description:
      'Beyzbol oyuncularının kullandığı koruyucu eldivendir. Topu yakalamak ve saha savunması yapmak için tasarlanmıştır. Oyun sırasında rahatlık ve kontrol sağlar.',
  },
  140: {
    name: 'Basketbol Topu',
    description:
      'Basketbol maçlarında kullanılan standart bir toptur. Top sürme, şut ve pas için tasarlanmıştır. Hem kapalı hem açık alanlarda oynamaya uygundur.',
  },
  141: {
    name: 'Basketbol Çemberi',
    description:
      'Basketbol potasının arkalığına monte edilen sağlam bir çember ve file düzeneğidir. Şut atmak ve sayı kazanmak için hedef oluşturur.',
  },
  142: {
    name: 'Kriket Topu',
    description:
      'Kriket sporunda kullanılan sert bir deri toptur. Oyunda top atılır ve sopayla vurulur. Sertliği ve dikişi oyunun hareket özelliklerini etkiler.',
  },
  143: {
    name: 'Kriket Sopası',
    description:
      'Vurucuların kriket topuna vurmak için kullandığı temel ekipmandır. Ahşaptan yapılır ve farklı boyut ve tasarımlarda bulunur.',
  },
  144: {
    name: 'Kriket Kaskı',
    description:
      'Özellikle vurucuların ve kale arkasındaki oyuncuların taktığı koruyucu başlıktır. Hızlı atışlara ve sekerek yükselen toplara karşı koruma sağlar.',
  },
  145: {
    name: 'Kriket Kale Direkleri',
    description:
      'Kriket kalesini oluşturan üç dikey çubuk ve bunların üstündeki iki küçük parçadan oluşur. Vurucular koşu sayısı kazanırken kalelerini korumaya çalışır.',
  },
  146: {
    name: 'Tüylü Badminton Topu',
    description:
      'Badminton sporunda kullanılan doğal tüylü toptur. Yüksek hızlı oyun için tasarlanmıştır ve maçlarda dengeli, isabetli uçuş sağlar.',
  },
  147: {
    name: 'Futbol Topu',
    description:
      'Futbol sporunda kullanılan standart toptur. Oyunda ayakla vuruş ve pas için tasarlanmıştır.',
  },
  148: {
    name: 'Golf Topu',
    description:
      'Golf sporunda kullanılan küçük bir toptur. Yüzeyindeki çukurlar, sopayla vurulduğunda aerodinamik kaldırma ve mesafe sağlar.',
  },
  149: {
    name: 'Demir Golf Sopası',
    description:
      'Çeşitli golf vuruşları için tasarlanmış bir sopa türüdür. Sağlam metal başlığı vardır. Yaklaşma, kısa mesafeli yükseltme vuruşları ve diğer golf tekniklerinde kullanılır.',
  },
  150: {
    name: 'Metal Beyzbol Sopası',
    description:
      'Metal alaşımlarından yapılmış dayanıklı ve hafif bir beyzbol sopasıdır. Beyzbol maçlarında ve vuruş antrenmanlarında yaygın olarak kullanılır.',
  },
  151: {
    name: 'Tenis Topu',
    description:
      'Tenis sporunda kullanılan standart toptur. Maçlarda veya antrenmanlarda sekmesi ve raketle vurulması için tasarlanmıştır.',
  },
  152: {
    name: 'Tenis Raketi',
    description:
      'Tenis sporunun temel ekipmanlarından biridir. Çerçevesi, telleri ve sapı sayesinde oyuncuların tenis topuna vurmasını sağlar.',
  },
  153: {
    name: 'Voleybol Topu',
    description:
      'Voleybol sporunda kullanılan standart toptur. Maçlarda pas, parmak pas ve file üzerinden smaç için tasarlanmıştır.',
  },
};

const REVIEW_TEXT = {
  'Awesome product!': 'Harika bir ürün!',
  'Excellent quality!': 'Mükemmel kalite!',
  'Fast shipping!': 'Hızlı kargo!',
  'Great product!': 'Çok iyi bir ürün!',
  'Great value for money!': 'Fiyatına göre çok iyi!',
  'Highly impressed!': 'Çok etkilendim!',
  'Highly recommended!': 'Kesinlikle tavsiye ederim!',
  'Not worth the price!': 'Fiyatına değmez!',
  'Poor quality!': 'Kalitesi kötü!',
  'Very dissatisfied!': 'Hiç memnun kalmadım!',
  'Very happy with my purchase!': 'Satın aldığıma çok sevindim!',
  'Very pleased!': 'Çok hoşuma gitti!',
  'Very satisfied!': 'Çok memnun kaldım!',
  'Very unhappy with my purchase!': 'Satın aldığıma hiç memnun değilim!',
  'Waste of money!': 'Para israfı!',
  'Would buy again!': 'Tekrar satın alırım!',
  'Would not buy again!': 'Tekrar satın almam!',
  'Would not recommend!': 'Tavsiye etmem!',
};

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();
const SavedProductsContext = createContext(null);
const SAVED_KEY = '@g231210383/saved-products/v1';

function productName(product) {
  return PRODUCT_TEXT[product.id]?.name ?? 'Spor malzemesi';
}

function formatPrice(price) {
  return `${price.toFixed(2).replace('.', ',')} $`;
}

function ProductCard({ product, onPress }) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={styles.card}
    >
      <Image
        source={{ uri: product.thumbnail }}
        style={styles.image}
        resizeMode="contain"
      />

      <View style={styles.info}>
        <Text style={styles.title}>{productName(product)}</Text>
        <Text style={styles.price}>{formatPrice(product.price)}</Text>
      </View>
    </Pressable>
  );
}

function SavedProductsProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState('loading');
  const [loadAttempt, setLoadAttempt] = useState(0);
  const [saving, setSaving] = useState(false);
  const writeInProgress = useRef(false);

  useEffect(() => {
    let active = true;

    async function load() {
      try {
        const raw = await AsyncStorage.getItem(SAVED_KEY);
        const saved = raw === null ? [] : JSON.parse(raw);

        if (
          !Array.isArray(saved) ||
          !saved.every(
            product =>
              product &&
              Number.isFinite(product.id) &&
              Number.isFinite(product.price)
          )
        ) {
          throw new Error('Geçersiz kayıt listesi');
        }

        if (active) {
          setProducts(saved);
          setStatus('ready');
        }
      } catch {
        if (active) {
          setStatus('error');
        }
      }
    }

    load();

    return () => {
      active = false;
    };
  }, [loadAttempt]);

  function retry() {
    setStatus('loading');
    setLoadAttempt(attempt => attempt + 1);
  }

  async function toggleProduct(product) {
    if (status !== 'ready' || writeInProgress.current) return;

    writeInProgress.current = true;
    setSaving(true);

    try {
      const exists = products.some(item => item.id === product.id);
      const next = exists
        ? products.filter(item => item.id !== product.id)
        : [product, ...products];

      await AsyncStorage.setItem(SAVED_KEY, JSON.stringify(next));
      setProducts(next);
    } catch {
      Alert.alert('Kayıt güncellenemedi', 'Lütfen tekrar dene.');
    } finally {
      writeInProgress.current = false;
      setSaving(false);
    }
  }

  return (
    <SavedProductsContext.Provider
      value={{ products, status, saving, toggleProduct, retry }}
    >
      {children}
    </SavedProductsContext.Provider>
  );
}

function StorageStatus({ status, retry }) {
  if (status === 'loading') {
    return <ActivityIndicator accessibilityLabel="Kayıtlar yükleniyor" />;
  }

  return (
    <View>
      <Text style={styles.message}>Kaydedilen ürünler okunamadı.</Text>

      <Pressable
        accessibilityRole="button"
        style={styles.saveButton}
        onPress={retry}
      >
        <Text style={styles.saveButtonText}>Tekrar dene</Text>
      </Pressable>
    </View>
  );
}

function ProductsScreen({ navigation }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(false);
  const [search, setSearch] = useState('');
  const requestRef = useRef(null);

  async function loadProducts(isRefresh = false) {
    if (requestRef.current) return;

    const controller = new AbortController();
    requestRef.current = controller;

    setError(false);

    if (isRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }

    try {
      const response = await fetch(PRODUCTS_URL, {
        signal: controller.signal,
      });

      if (!response.ok) {
        throw new Error(`API hatası: ${response.status}`);
      }

      const data = await response.json();

      if (!Array.isArray(data.products)) {
        throw new Error('Geçersiz ürün listesi');
      }

      if (!controller.signal.aborted) {
        setProducts(data.products);
      }
    } catch {
      if (!controller.signal.aborted) {
        if (isRefresh) {
          Alert.alert(
            'Ürünler yenilenemedi',
            'İnternet bağlantını kontrol edip tekrar dene.'
          );
        } else {
          setError(true);
        }
      }
    } finally {
      if (requestRef.current === controller) {
        requestRef.current = null;
      }

      if (!controller.signal.aborted) {
        setLoading(false);
        setRefreshing(false);
      }
    }
  }

  useEffect(() => {
    loadProducts();

    return () => {
      requestRef.current?.abort();
      requestRef.current = null;
    };
  }, []);

  const searchTerm = search.trim().toLocaleLowerCase('tr-TR');

  const filteredProducts = products.filter(product =>
    productName(product).toLocaleLowerCase('tr-TR').includes(searchTerm)
  );

  return (
    <View style={styles.screen}>
      <View style={styles.searchRow}>
        <TextInput
          placeholder="Ürün ara..."
          placeholderTextColor="#697386"
          accessibilityLabel="Ürün ara"
          value={search}
          onChangeText={setSearch}
          style={styles.searchInput}
        />

        {search.length > 0 && (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Aramayı temizle"
            onPress={() => setSearch('')}
            style={styles.clearSearchButton}
          >
            <Text style={styles.clearSearchText}>✕</Text>
          </Pressable>
        )}
      </View>

      {loading ? (
        <ActivityIndicator size="large" />
      ) : error ? (
        <View>
          <Text style={styles.message}>Ürünler yüklenemedi.</Text>

          <Pressable
            accessibilityRole="button"
            onPress={() => loadProducts()}
            style={styles.saveButton}
          >
            <Text style={styles.saveButtonText}>Tekrar dene</Text>
          </Pressable>
        </View>
      ) : (
        <FlatList
          data={filteredProducts}
          keyExtractor={item => String(item.id)}
          keyboardShouldPersistTaps="handled"
          refreshing={refreshing}
          onRefresh={() => loadProducts(true)}
          alwaysBounceVertical
          contentContainerStyle={{ flexGrow: 1 }}
          ListEmptyComponent={
            <Text style={styles.message}>Ürün bulunamadı.</Text>
          }
          renderItem={({ item }) => (
            <ProductCard
              product={item}
              onPress={() =>
                navigation.navigate('Detay', { product: item })
              }
            />
          )}
        />
      )}
    </View>
  );
}

function SavedScreen({ navigation }) {
  const { products, status, retry } = useContext(SavedProductsContext);

  return (
    <View style={styles.screen}>
      {status === 'ready' ? (
        <FlatList
          data={products}
          keyExtractor={item => String(item.id)}
          ListEmptyComponent={
            <Text style={styles.message}>Henüz kayıt yok.</Text>
          }
          renderItem={({ item }) => (
            <ProductCard
              product={item}
              onPress={() =>
                navigation.navigate('Detay', {
                  product: item,
                  fromSaved: true,
                })
              }
            />
          )}
        />
      ) : (
        <StorageStatus status={status} retry={retry} />
      )}
    </View>
  );
}

function ProductDetailScreen({ route }) {
  const { product } = route.params;
  const { products, status, saving, toggleProduct, retry } =
    useContext(SavedProductsContext);

  const isSaved = products.some(item => item.id === product.id);
  const description =
    PRODUCT_TEXT[product.id]?.description ??
    'Bu ürünün Türkçe açıklaması henüz mevcut değil.';
  const discount = product.discountPercentage ?? 0;
  const discountedPrice = product.price * (1 - discount / 100);
  const photos = product.images?.length
    ? product.images
    : [product.thumbnail].filter(Boolean);
  const reviews = product.reviews ?? [];

  async function shareProduct() {
    try {
      await Share.share({
        message:
          `${productName(product)}\n\n` +
          `${description}\n\n` +
          `İndirimli fiyat: ${formatPrice(discountedPrice)}\n\n` +
          `Ürün bağlantısı: https://dummyjson.com/products/${product.id}`,
      });
    } catch {
      Alert.alert('Paylaşım açılamadı', 'Lütfen tekrar dene.');
    }
  }

  return (
    <ScrollView
      style={styles.detailScreen}
      contentContainerStyle={styles.detailContent}
    >
      {photos.length > 0 && (
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {photos.map((uri, index) => (
            <Image
              key={`${uri}-${index}`}
              source={{ uri }}
              style={styles.detailImage}
              resizeMode="contain"
              accessibilityLabel={`${productName(product)} görseli ${index + 1}`}
            />
          ))}
        </ScrollView>
      )}

      <Text style={styles.detailTitle}>{productName(product)}</Text>

      {discount > 0 && (
        <Text style={styles.oldPrice}>{formatPrice(product.price)}</Text>
      )}

      <Text style={styles.detailPrice}>
        {formatPrice(discountedPrice)}
      </Text>

      {Number.isFinite(product.stock) && product.stock < 10 && (
        <Text style={styles.stockBadge}>
          {product.stock === 0 ? 'Stokta yok' : `Son ${product.stock} ürün`}
        </Text>
      )}

      {status === 'ready' ? (
        <Pressable
          accessibilityRole="button"
          accessibilityState={{ disabled: saving }}
          disabled={saving}
          style={styles.saveButton}
          onPress={() => {
            if (isSaved) {
              Alert.alert(
                'Ürünü kaldır',
                'Bu ürünü kaydedilenlerden kaldırmak istiyor musun?',
                [
                  {
                    text: 'Vazgeç',
                    style: 'cancel',
                  },
                  {
                    text: 'Kaldır',
                    style: 'destructive',
                    onPress: () => toggleProduct(product),
                  },
                ]
              );
            } else {
              toggleProduct(product);
            }
          }}
        >
          <Text style={styles.saveButtonText}>
            {saving
              ? 'Güncelleniyor…'
              : isSaved
                ? 'Kaydedilenlerden kaldır'
                : 'Kaydet'}
          </Text>
        </Pressable>
      ) : (
        <StorageStatus status={status} retry={retry} />
      )}

      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Ürünü paylaş"
        style={styles.saveButton}
        onPress={shareProduct}
      >
        <Text style={styles.saveButtonText}>Paylaş</Text>
      </Pressable>

      <Text style={styles.sectionTitle}>Ürün bilgileri</Text>
      <Text style={styles.bodyText}>{description}</Text>

      <Text style={styles.bodyText}>
        Marka: {product.brand || 'Belirtilmemiş'}
      </Text>

      <Text style={styles.bodyText}>
        Puan: {product.rating?.toLocaleString('tr-TR') ?? 'Belirtilmemiş'} / 5
      </Text>

      <Text style={styles.bodyText}>
        Stok:{' '}
        {Number.isFinite(product.stock)
          ? `${product.stock} adet`
          : 'Belirtilmemiş'}
      </Text>

      <Text style={styles.sectionTitle}>Müşteri değerlendirmeleri</Text>

      {reviews.length === 0 && (
        <Text style={styles.bodyText}>Henüz değerlendirme yok.</Text>
      )}

      {reviews.map((review, index) => (
        <View key={index} style={styles.review}>
          <Text style={styles.title}>★ {review.rating} / 5</Text>

          <Text style={styles.bodyText}>
            {review.reviewerName || 'Müşteri'}
          </Text>

          <Text style={styles.bodyText}>
            {REVIEW_TEXT[review.comment?.trim()] ??
              'Bu yorumun Türkçe çevirisi henüz mevcut değil.'}
          </Text>

          {review.date && (
            <Text style={styles.bodyText}>
              {new Date(review.date).toLocaleDateString('tr-TR')}
            </Text>
          )}
        </View>
      ))}
    </ScrollView>
  );
}

function MainTabs() {
  return (
    <Tab.Navigator>
      <Tab.Screen
        name="Ürünler"
        component={ProductsScreen}
        options={{
          title: 'Spor Malzemeleri',
          tabBarLabel: 'Ürünler',
        }}
      />
      <Tab.Screen name="Kaydedilenler" component={SavedScreen} />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <SavedProductsProvider>
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen
            name="AnaSekmeler"
            component={MainTabs}
            options={{ headerShown: false }}
          />

          <Stack.Screen
            name="Detay"
            component={ProductDetailScreen}
            options={({ navigation, route }) => ({
              title: 'Ürün Detayı',
              headerBackVisible: false,
              headerLeft: ({ tintColor }) => (
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={
                    route.params?.fromSaved
                      ? 'Kaydedilenlere dön'
                      : 'Spor Malzemeleri ekranına dön'
                  }
                  onPress={() => navigation.goBack()}
                  hitSlop={8}
                >
                  <Text
                    style={{
                      color: tintColor ?? '#2457A6',
                      fontSize: 15,
                    }}
                  >
                    {route.params?.fromSaved
                      ? '‹ Kaydedilenler'
                      : '‹ Spor Malzemeleri'}
                  </Text>
                </Pressable>
              ),
            })}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </SavedProductsProvider>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F4F6FA',
    padding: 16,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginBottom: 12,
  },
  searchInput: {
    flex: 1,
    padding: 12,
    fontSize: 16,
    color: '#172033',
  },
  clearSearchButton: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  clearSearchText: {
    fontSize: 20,
    color: '#2457A6',
    fontWeight: '600',
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
  },
  image: {
    width: 72,
    height: 72,
    marginRight: 12,
  },
  info: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
  },
  price: {
    color: '#2457A6',
    fontWeight: '600',
    marginTop: 6,
  },
  message: {
    textAlign: 'center',
    marginTop: 16,
  },
  saveButton: {
    alignSelf: 'flex-start',
    backgroundColor: '#2457A6',
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginTop: 12,
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  detailScreen: {
    flex: 1,
    backgroundColor: '#F4F6FA',
  },
  detailContent: {
    padding: 16,
    paddingBottom: 32,
  },
  detailImage: {
    width: 260,
    height: 210,
    marginRight: 10,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
  },
  detailTitle: {
    fontSize: 24,
    fontWeight: '700',
    marginTop: 16,
    marginBottom: 8,
  },
  oldPrice: {
    color: '#596476',
    textDecorationLine: 'line-through',
  },
  detailPrice: {
    color: '#2457A6',
    fontSize: 24,
    fontWeight: '700',
    marginTop: 4,
  },
  stockBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#FFF0D8',
    color: '#7A3800',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 5,
    marginTop: 10,
    fontWeight: '600',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginTop: 20,
    marginBottom: 8,
  },
  bodyText: {
    fontSize: 15,
    lineHeight: 22,
    color: '#364152',
    marginBottom: 4,
  },
  review: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 12,
    marginBottom: 8,
  },
});