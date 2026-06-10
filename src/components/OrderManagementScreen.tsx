import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Order, getAllOrders, updateOrderStatus } from '../database';

const OrderManagementScreen = () => {
  const [orders, setOrders] = useState<Order[]>([]);

  useFocusEffect(
    useCallback(() => {
      loadOrders();
    }, [])
  );

  const loadOrders = async () => {
    const data = await getAllOrders();
    setOrders(data);
  };

  const handleStatusChange = (orderId: number, currentStatus: string) => {
    const statuses = ['Chờ duyệt', 'Đang giao', 'Đã giao', 'Đã hủy'];
    const buttons = statuses.map(status => ({
      text: status,
      onPress: async () => {
        if (status !== currentStatus) {
          await updateOrderStatus(orderId, status);
          loadOrders();
        }
      }
    }));
    buttons.push({ text: 'Thoát', onPress: async () => {} });

    Alert.alert('Cập nhật trạng thái', 'Chọn trạng thái mới cho đơn hàng:', buttons);
  };

  const renderItem = ({ item }: { item: Order }) => (
    <View style={styles.orderCard}>
      <View style={styles.orderHeader}>
        <Text style={styles.orderId}>Mã ĐH: #{item.id}</Text>
        <Text style={styles.orderDate}>{new Date(item.date).toLocaleDateString('vi-VN')}</Text>
      </View>
      <Text style={styles.userId}>User ID: {item.userId}</Text>
      <Text style={styles.orderTotal}>Tổng tiền: {item.total.toLocaleString()} đ</Text>
      
      <View style={styles.statusContainer}>
        <Text style={styles.statusLabel}>Trạng thái: </Text>
        <TouchableOpacity 
          style={styles.statusButton} 
          onPress={() => handleStatusChange(item.id, item.status)}
        >
          <Text style={[
            styles.statusText, 
            { color: item.status === 'Đã giao' ? '#4CAF50' : item.status === 'Đã hủy' ? '#f44336' : '#FF9800' }
          ]}>
            {item.status} ▾
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Quản lý Đơn hàng</Text>
      <FlatList 
        data={orders}
        keyExtractor={item => item.id.toString()}
        renderItem={renderItem}
        ListEmptyComponent={<Text style={styles.emptyText}>Chưa có đơn hàng nào trong hệ thống.</Text>}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5', padding: 15 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
  emptyText: { textAlign: 'center', fontSize: 16, color: '#7f8c8d', marginTop: 50 },
  orderCard: { backgroundColor: 'white', padding: 15, borderRadius: 10, marginBottom: 15, elevation: 3, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.2, shadowRadius: 2 },
  orderHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 5 },
  orderId: { fontSize: 16, fontWeight: 'bold' },
  orderDate: { fontSize: 14, color: '#555' },
  userId: { fontSize: 14, marginBottom: 5 },
  orderTotal: { fontSize: 16, color: '#E91E63', fontWeight: 'bold', marginBottom: 10 },
  statusContainer: { flexDirection: 'row', alignItems: 'center', marginTop: 5, borderTopWidth: 1, borderTopColor: '#eee', paddingTop: 10 },
  statusLabel: { fontSize: 14, fontWeight: 'bold' },
  statusButton: { paddingHorizontal: 10, paddingVertical: 5, backgroundColor: '#f0f0f0', borderRadius: 5 },
  statusText: { fontSize: 14, fontWeight: 'bold' }
});

export default OrderManagementScreen;
