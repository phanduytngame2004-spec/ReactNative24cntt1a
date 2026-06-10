import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Order, getUserOrders } from '../database';

const OrderHistoryScreen = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [userId, setUserId] = useState<number | null>(null);

  useFocusEffect(
    useCallback(() => {
      loadOrders();
    }, [])
  );

  const loadOrders = async () => {
    try {
      const userStr = await AsyncStorage.getItem('loggedInUser');
      if (userStr) {
        const user = JSON.parse(userStr);
        setUserId(user.id);
        const data = await getUserOrders(user.id);
        setOrders(data);
      } else {
        setOrders([]);
        setUserId(null);
      }
    } catch (error) {
      console.error(error);
    }
  };

  const renderItem = ({ item }: { item: Order }) => (
    <View style={styles.orderCard}>
      <View style={styles.orderHeader}>
        <Text style={styles.orderId}>Mã đơn hàng: #{item.id}</Text>
        <Text style={[styles.orderStatus, { color: item.status === 'Đã giao' ? '#4CAF50' : '#FF9800' }]}>
          {item.status}
        </Text>
      </View>
      <Text style={styles.orderDate}>Ngày đặt: {new Date(item.date).toLocaleDateString('vi-VN')} {new Date(item.date).toLocaleTimeString('vi-VN')}</Text>
      <Text style={styles.orderTotal}>Tổng tiền: {item.total.toLocaleString()} đ</Text>
    </View>
  );

  if (!userId) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.emptyText}>Vui lòng đăng nhập để xem lịch sử mua hàng.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Lịch sử đơn hàng</Text>
      <FlatList 
        data={orders}
        keyExtractor={item => item.id.toString()}
        renderItem={renderItem}
        ListEmptyComponent={<Text style={styles.emptyText}>Bạn chưa có đơn hàng nào.</Text>}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f9fa', padding: 15 },
  centerContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
  emptyText: { textAlign: 'center', fontSize: 16, color: '#7f8c8d', marginTop: 50 },
  orderCard: { backgroundColor: 'white', padding: 15, borderRadius: 10, marginBottom: 15, elevation: 3, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.2, shadowRadius: 2 },
  orderHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  orderId: { fontSize: 16, fontWeight: 'bold' },
  orderStatus: { fontSize: 14, fontWeight: 'bold' },
  orderDate: { fontSize: 14, color: '#555', marginBottom: 5 },
  orderTotal: { fontSize: 16, color: '#E91E63', fontWeight: 'bold' }
});

export default OrderHistoryScreen;
