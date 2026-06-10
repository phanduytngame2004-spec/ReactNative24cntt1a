import React, { useState, useEffect } from 'react';
import {
  View, Text, StyleSheet, FlatList, Image,
  TouchableOpacity, Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Product, Category, fetchProducts, fetchCategories, addToCart } from '../database';
import { HomeStackParamList } from './HomeStackScreen';

type NavProp = NativeStackNavigationProp<HomeStackParamList>;

const getImageSource = (img: string | undefined) => {
  if (!img) return require('../images/hinh1.jpg');
  if (img.startsWith('file://') || img.startsWith('content://') ||
      img.startsWith('http://') || img.startsWith('https://') || img.startsWith('/')) {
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

const CategorySelector = () => {
  const navigation = useNavigation<NavProp>();
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [selectedCat, setSelectedCat] = useState<number>(0);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const cats = await fetchCategories();
    setCategories([{ id: 0, name: 'Tất cả' }, ...cats]);
    const prods = await fetchProducts();
    setAllProducts(prods);
    setProducts(prods);
  };

  const handleSelectCategory = (catId: number) => {
    setSelectedCat(catId);
    if (catId === 0) {
      setProducts(allProducts);
    } else {
      setProducts(allProducts.filter(p => p.categoryId === catId));
    }
  };

  const handleAddToCart = async (product: Product) => {
    const userStr = await AsyncStorage.getItem('loggedInUser');
    if (!userStr) {
      Alert.alert('Chưa đăng nhập', 'Vui lòng đăng nhập để mua hàng.');
      return;
    }
    const user = JSON.parse(userStr);
    await addToCart(user.id, product.id, 1);
    Alert.alert('Thành công', 'Đã thêm vào giỏ hàng!');
  };

  const renderProduct = ({ item }: { item: Product }) => (
    <TouchableOpacity
      style={styles.productCard}
      onPress={() => navigation.navigate('ProductDetail', { product: item })}
    >
      <Image source={getImageSource(item.img)} style={styles.productImage} />
      <Text style={styles.productName} numberOfLines={2}>{item.name}</Text>
      <Text style={styles.productPrice}>{item.price.toLocaleString()} đ</Text>
      <TouchableOpacity style={styles.addBtn} onPress={() => handleAddToCart(item)}>
        <Text style={styles.addBtnText}>🛒 Thêm</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backText}>← Quay lại</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Danh mục sản phẩm</Text>
      </View>

      {/* Category chips */}
      <FlatList
        data={categories}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={c => c.id.toString()}
        style={styles.catList}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[styles.catChip, selectedCat === item.id && styles.catChipSelected]}
            onPress={() => handleSelectCategory(item.id)}
          >
            <Text style={[styles.catChipText, selectedCat === item.id && styles.catChipTextSelected]}>
              {item.name}
            </Text>
          </TouchableOpacity>
        )}
      />

      {/* Products grid */}
      <FlatList
        data={products}
        numColumns={2}
        keyExtractor={p => p.id.toString()}
        contentContainerStyle={styles.grid}
        renderItem={renderProduct}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Không có sản phẩm nào trong danh mục này.</Text>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f9fa' },
  header: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#6200ea', paddingVertical: 14, paddingHorizontal: 12,
  },
  backBtn: { marginRight: 12 },
  backText: { color: '#fff', fontSize: 16 },
  headerTitle: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  catList: { paddingVertical: 10, paddingHorizontal: 8, maxHeight: 55 },
  catChip: {
    paddingHorizontal: 18, paddingVertical: 8, marginHorizontal: 4,
    backgroundColor: '#f0f0f0', borderRadius: 20,
  },
  catChipSelected: { backgroundColor: '#E91E63' },
  catChipText: { fontSize: 14, fontWeight: 'bold', color: '#333' },
  catChipTextSelected: { color: '#fff' },
  grid: { paddingHorizontal: 6, paddingBottom: 20 },
  productCard: {
    flex: 1, margin: 6, backgroundColor: '#fff', borderRadius: 12,
    padding: 10, alignItems: 'center', elevation: 3,
    shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 4,
  },
  productImage: { width: 110, height: 110, borderRadius: 10, resizeMode: 'cover' },
  productName: {
    fontSize: 13, fontWeight: 'bold', marginTop: 8,
    textAlign: 'center', color: '#333',
  },
  productPrice: { fontSize: 13, color: '#E91E63', marginVertical: 4 },
  addBtn: {
    backgroundColor: '#6200ea', paddingVertical: 6, paddingHorizontal: 14,
    borderRadius: 20, marginTop: 4,
  },
  addBtnText: { color: '#fff', fontSize: 12, fontWeight: 'bold' },
  emptyText: { textAlign: 'center', marginTop: 40, color: '#888', fontSize: 15 },
});

export default CategorySelector;
