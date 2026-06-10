import React, { useState, useEffect } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet, Image,
  ScrollView, FlatList, Alert, TextInput,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import Header from './Header';
import {
  Product, Category, initDatabase, fetchProducts,
  fetchCategories, addToCart, filterProductsByPrice,
} from '../database';
import { HomeStackParamList } from './HomeStackScreen';
import AsyncStorage from '@react-native-async-storage/async-storage';

type HomeScreenProps = NativeStackScreenProps<HomeStackParamList, 'Home'>;

const HomeScreen = ({ navigation }: HomeScreenProps) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  useEffect(() => {
    initDatabase(() => {
      loadData();
    });
  }, []);

  const loadData = async () => {
    const cats = await fetchCategories();
    setCategories([{ id: 0, name: 'Tất cả' }, ...cats]);
    const prods = await fetchProducts();
    const reversed = [...prods].reverse();
    setAllProducts(reversed);
    setProducts(reversed);
  };

  // Tìm kiếm theo tên hoặc tên danh mục (#9)
  const handleSearch = (text: string) => {
    setSearchTerm(text);
    if (!text) {
      setProducts(allProducts);
      return;
    }
    const lower = text.toLowerCase();
    const catMatches = categories
      .filter(c => c.name.toLowerCase().includes(lower))
      .map(c => c.id);
    const filtered = allProducts.filter(
      p => p.name.toLowerCase().includes(lower) || catMatches.includes(p.categoryId),
    );
    setProducts(filtered);
  };

  const handleSelectCategory = (categoryId: number) => {
    setSelectedCategoryId(categoryId);
    setSearchTerm('');
    if (categoryId === 0) {
      setProducts(allProducts);
    } else {
      setProducts(allProducts.filter(p => p.categoryId === categoryId));
    }
  };

  const handleFilterPrice = async () => {
    if (!minPrice && !maxPrice) {
      loadData();
      return;
    }
    const min = minPrice ? parseFloat(minPrice) : 0;
    const max = maxPrice ? parseFloat(maxPrice) : Number.MAX_VALUE;
    const filtered = await filterProductsByPrice(min, max);
    setProducts(filtered);
  };

  const handleAddToCart = async (product: Product) => {
    try {
      const userStr = await AsyncStorage.getItem('loggedInUser');
      if (!userStr) {
        Alert.alert('Chưa đăng nhập', 'Vui lòng đăng nhập để mua hàng.');
        return;
      }
      const user = JSON.parse(userStr);
      await addToCart(user.id, product.id, 1);
      Alert.alert('Thành công', 'Đã thêm vào giỏ hàng!');
    } catch (error) {
      console.error(error);
    }
  };

  const getImageSource = (img: string | undefined) => {
    if (!img) return require('../images/hinh1.jpg');
    if (
      img.startsWith('file://') || img.startsWith('content://') ||
      img.startsWith('http://') || img.startsWith('https://') || img.startsWith('/')
    ) {
      return { uri: img };
    }
    switch (img) {
      case 'shopping.webp':   return require('../images/shopping.webp');
      case 'shopping_1.webp': return require('../images/shopping_1.webp');
      case 'shopping_2.webp': return require('../images/shopping_2.webp');
      case 'shopping_3.webp': return require('../images/shopping_3.webp');
      case 'shopping_4.webp': return require('../images/shopping_4.webp');
      default: return require('../images/hinh1.jpg');
    }
  };

  const renderItem = ({ item }: { item: Product }) => (
    <TouchableOpacity
      style={styles.productCard}
      onPress={() => navigation.navigate('ProductDetail', { product: item })}
    >
      <Image source={getImageSource(item.img)} style={styles.productImage} />
      <Text style={styles.productName} numberOfLines={2}>{item.name}</Text>
      <Text style={styles.productPrice}>{item.price.toLocaleString()} đ</Text>
      <TouchableOpacity style={styles.buyButton} onPress={() => handleAddToCart(item)}>
        <Text style={styles.buyButtonText}>Mua Ngay</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Banner (#2) */}
      <View style={styles.bannerContainer}>
        <Text style={styles.bannerText}>🛍️ ABC Store</Text>
        <Text style={styles.bannerSub}>Thời trang cho mọi người</Text>
      </View>

      {/* Menu điều hướng (#2) */}
      <View style={styles.menuRow}>
        <TouchableOpacity style={styles.menuBtn} onPress={() => loadData()}>
          <Text style={styles.menuIcon}>🏠</Text>
          <Text style={styles.menuLabel}>Trang chủ</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.menuBtn}
          onPress={() => navigation.navigate('CategorySelector')}
        >
          <Text style={styles.menuIcon}>📂</Text>
          <Text style={styles.menuLabel}>Danh mục SP</Text>
        </TouchableOpacity>
      </View>

      {/* Header (user info + quick nav) */}
      <View style={{ paddingHorizontal: 10 }}>
        <Header />
      </View>

      {/* Danh mục ngang (#3) */}
      <View style={styles.categoryContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {categories.map(cat => (
            <TouchableOpacity
              key={cat.id}
              style={[
                styles.categoryItem,
                selectedCategoryId === cat.id ? styles.categoryItemSelected : null,
              ]}
              onPress={() => handleSelectCategory(cat.id)}
            >
              <Text style={[
                styles.categoryText,
                selectedCategoryId === cat.id ? styles.categoryTextSelected : null,
              ]}>
                {cat.name}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Thanh tìm kiếm (#9) */}
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="🔍  Tìm theo tên hoặc danh mục..."
          placeholderTextColor="#999"
          value={searchTerm}
          onChangeText={handleSearch}
        />
      </View>

      {/* Bộ lọc giá (#10) */}
      <View style={styles.filterContainer}>
        <TextInput
          style={styles.filterInput}
          placeholder="Giá từ..."
          keyboardType="numeric"
          value={minPrice}
          onChangeText={setMinPrice}
        />
        <Text style={{ alignSelf: 'center', marginHorizontal: 4 }}>-</Text>
        <TextInput
          style={styles.filterInput}
          placeholder="Đến giá..."
          keyboardType="numeric"
          value={maxPrice}
          onChangeText={setMaxPrice}
        />
        <TouchableOpacity style={styles.filterBtn} onPress={handleFilterPrice}>
          <Text style={styles.filterBtnText}>Lọc</Text>
        </TouchableOpacity>
      </View>

      {/* Danh sách sản phẩm (#1) */}
      <FlatList
        data={products}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        numColumns={2}
        contentContainerStyle={styles.listContainer}
        scrollEnabled={false}
        ListEmptyComponent={
          <Text style={{ textAlign: 'center', marginTop: 20, color: '#888' }}>
            Không có sản phẩm nào
          </Text>
        }
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { paddingBottom: 100, backgroundColor: '#f8f9fa' },

  bannerContainer: {
    backgroundColor: '#6200ea', paddingVertical: 20,
    alignItems: 'center',
  },
  bannerText: { fontSize: 26, fontWeight: 'bold', color: '#fff' },
  bannerSub: { fontSize: 14, color: '#d1c4e9', marginTop: 4 },

  menuRow: {
    flexDirection: 'row', backgroundColor: '#fff',
    borderBottomWidth: 1, borderBottomColor: '#eee',
  },
  menuBtn: {
    flex: 1, alignItems: 'center', paddingVertical: 12,
    borderRightWidth: 1, borderRightColor: '#eee',
  },
  menuIcon: { fontSize: 22 },
  menuLabel: { fontSize: 12, color: '#444', marginTop: 2 },

  categoryContainer: {
    paddingVertical: 8, backgroundColor: '#fff',
    borderBottomWidth: 1, borderBottomColor: '#eee',
  },
  categoryItem: {
    paddingHorizontal: 18, paddingVertical: 8,
    marginHorizontal: 4, backgroundColor: '#f0f0f0', borderRadius: 20,
  },
  categoryItemSelected: { backgroundColor: '#E91E63' },
  categoryText: { fontSize: 14, fontWeight: 'bold', color: '#333' },
  categoryTextSelected: { color: '#fff' },

  searchContainer: { paddingHorizontal: 12, paddingTop: 10 },
  searchInput: {
    backgroundColor: '#fff', borderRadius: 25,
    paddingHorizontal: 18, paddingVertical: 10, fontSize: 14,
    borderWidth: 1, borderColor: '#ddd', elevation: 2,
  },

  filterContainer: {
    flexDirection: 'row', paddingHorizontal: 10,
    paddingTop: 8, paddingBottom: 4,
  },
  filterInput: {
    flex: 1, borderWidth: 1, borderColor: '#ccc', borderRadius: 8,
    padding: 8, marginHorizontal: 3, backgroundColor: 'white', fontSize: 13,
  },
  filterBtn: {
    backgroundColor: '#4CAF50', paddingHorizontal: 14,
    justifyContent: 'center', borderRadius: 8,
  },
  filterBtnText: { color: 'white', fontWeight: 'bold' },

  listContainer: { paddingHorizontal: 5, paddingTop: 8 },
  productCard: {
    flex: 1, backgroundColor: '#fff', margin: 5, padding: 10,
    borderRadius: 12, alignItems: 'center',
    shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 5, elevation: 3,
  },
  productImage: { width: 120, height: 120, borderRadius: 10, resizeMode: 'cover' },
  productName: {
    fontSize: 14, fontWeight: 'bold', marginTop: 6,
    textAlign: 'center', color: '#333',
  },
  productPrice: { fontSize: 13, color: '#E91E63', marginVertical: 6 },
  buyButton: {
    backgroundColor: '#E91E63', paddingVertical: 7,
    paddingHorizontal: 16, borderRadius: 20,
  },
  buyButtonText: { color: '#fff', fontWeight: 'bold', fontSize: 13 },
});

export default HomeScreen;
