import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image, Alert } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { CartItem, getCartItems, updateCartQuantity, removeFromCart, placeOrder } from '../database';

const CartScreen = () => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [userId, setUserId] = useState<number | null>(null);

  useFocusEffect(
    useCallback(() => {
      loadCart();
    }, [])
  );

  const loadCart = async () => {
    try {
      const userStr = await AsyncStorage.getItem('loggedInUser');
      if (userStr) {
        const user = JSON.parse(userStr);
        setUserId(user.id);
        const items = await getCartItems(user.id);
        setCartItems(items);
      } else {
        setCartItems([]);
        setUserId(null);
      }
    } catch (error) {
      console.error(error);
    }
  };

  const handleUpdateQuantity = async (item: CartItem, delta: number) => {
    const newQuantity = item.quantity + delta;
    if (newQuantity <= 0) {
      handleRemoveItem(item.id);
    } else {
      await updateCartQuantity(item.id, newQuantity);
      loadCart();
    }
  };

  const handleRemoveItem = (cartItemId: number) => {
    Alert.alert('Xóa', 'Bạn muốn xóa sản phẩm này khỏi giỏ hàng?', [
      { text: 'Hủy', style: 'cancel' },
      { text: 'Xóa', style: 'destructive', onPress: async () => {
          await removeFromCart(cartItemId);
          loadCart();
      }}
    ]);
  };

  const handleCheckout = async () => {
    if (!userId) {
      Alert.alert('Lỗi', 'Vui lòng đăng nhập để thanh toán.');
      return;
    }
    if (cartItems.length === 0) {
      Alert.alert('Trống', 'Giỏ hàng của bạn đang trống.');
      return;
    }

    Alert.alert('Xác nhận', `Thanh toán tổng cộng ${totalPrice.toLocaleString()} đ?`, [
      { text: 'Hủy', style: 'cancel' },
      { text: 'Đặt hàng', onPress: async () => {
          const success = await placeOrder(userId, totalPrice, cartItems);
          if (success) {
            Alert.alert('Thành công', 'Đơn hàng của bạn đã được đặt thành công!');
            loadCart();
          } else {
            Alert.alert('Lỗi', 'Có lỗi xảy ra khi đặt hàng.');
          }
      }}
    ]);
  };

  const getImageSource = (img: string | undefined) => {
    if (!img) return require('../images/hinh1.jpg');
    if (img.startsWith('file://') || img.startsWith('content://') || img.startsWith('http://') || img.startsWith('https://') || img.startsWith('/')) {
      return { uri: img };
    }
    switch (img) {
      case 'shopping.webp': return require('../images/shopping.webp');
      case 'shopping_1.webp': return require('../images/shopping_1.webp');
      case 'shopping_2.webp': return require('../images/shopping_2.webp');
      case 'shopping_3.webp': return require('../images/shopping_3.webp');
      case 'shopping_4.webp': return require('../images/shopping_4.webp');
      default: return require('../images/hinh1.jpg');
    }
  };

  const renderItem = ({ item }: { item: CartItem }) => (
    <View style={styles.cartItem}>
      <Image source={getImageSource(item.img)} style={styles.itemImage} />
      <View style={styles.itemInfo}>
        <Text style={styles.itemName}>{item.name}</Text>
        <Text style={styles.itemPrice}>{item.price?.toLocaleString()} đ</Text>
        <View style={styles.quantityContainer}>
          <TouchableOpacity style={styles.qtyBtn} onPress={() => handleUpdateQuantity(item, -1)}>
            <Text style={styles.qtyText}>-</Text>
          </TouchableOpacity>
          <Text style={styles.qtyValue}>{item.quantity}</Text>
          <TouchableOpacity style={styles.qtyBtn} onPress={() => handleUpdateQuantity(item, 1)}>
            <Text style={styles.qtyText}>+</Text>
          </TouchableOpacity>
        </View>
      </View>
      <TouchableOpacity style={styles.removeBtn} onPress={() => handleRemoveItem(item.id)}>
        <Text style={styles.removeText}>X</Text>
      </TouchableOpacity>
    </View>
  );

  const totalPrice = cartItems.reduce((sum, item) => sum + ((item.price || 0) * item.quantity), 0);

  if (!userId) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.emptyText}>Vui lòng đăng nhập để xem giỏ hàng.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Giỏ hàng của bạn</Text>
      <FlatList 
        data={cartItems}
        keyExtractor={item => item.id.toString()}
        renderItem={renderItem}
        ListEmptyComponent={<Text style={styles.emptyText}>Giỏ hàng trống</Text>}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
      {cartItems.length > 0 && (
        <View style={styles.footer}>
          <Text style={styles.totalText}>Tổng cộng: {totalPrice.toLocaleString()} đ</Text>
          <TouchableOpacity style={styles.checkoutBtn} onPress={handleCheckout}>
            <Text style={styles.checkoutBtnText}>Thanh Toán</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f9fa', padding: 15 },
  centerContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
  emptyText: { textAlign: 'center', fontSize: 16, color: '#7f8c8d', marginTop: 50 },
  cartItem: { flexDirection: 'row', backgroundColor: 'white', borderRadius: 10, padding: 10, marginBottom: 15, alignItems: 'center', elevation: 2 },
  itemImage: { width: 70, height: 70, borderRadius: 8, marginRight: 15 },
  itemInfo: { flex: 1 },
  itemName: { fontSize: 16, fontWeight: 'bold' },
  itemPrice: { color: '#E91E63', marginVertical: 5 },
  quantityContainer: { flexDirection: 'row', alignItems: 'center' },
  qtyBtn: { backgroundColor: '#e0e0e0', width: 30, height: 30, justifyContent: 'center', alignItems: 'center', borderRadius: 15 },
  qtyText: { fontSize: 18, fontWeight: 'bold' },
  qtyValue: { marginHorizontal: 15, fontSize: 16 },
  removeBtn: { padding: 10 },
  removeText: { color: 'red', fontWeight: 'bold', fontSize: 16 },
  footer: { backgroundColor: 'white', padding: 20, borderRadius: 10, elevation: 5, marginTop: 10 },
  totalText: { fontSize: 18, fontWeight: 'bold', marginBottom: 15, textAlign: 'right' },
  checkoutBtn: { backgroundColor: '#4CAF50', padding: 15, borderRadius: 8, alignItems: 'center' },
  checkoutBtnText: { color: 'white', fontWeight: 'bold', fontSize: 18 }
});

export default CartScreen;
