import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, FlatList, StyleSheet, Alert } from 'react-native';
import { User, fetchUsers, updateUser, deleteUser } from '../database';

const UserManagementScreen = () => {
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    const data = await fetchUsers();
    setUsers(data);
  };

  const handleToggleRole = async (user: User) => {
    // Không cho phép tự đổi quyền của admin chính
    if (user.username === 'admin') {
      Alert.alert('Cảnh báo', 'Không thể thay đổi quyền của tài khoản admin gốc!');
      return;
    }
    const newRole = user.role === 'admin' ? 'user' : 'admin';
    const updatedUser = { ...user, role: newRole };
    await updateUser(updatedUser);
    loadUsers();
  };

  const handleDelete = (user: User) => {
    if (user.username === 'admin') {
      Alert.alert('Cảnh báo', 'Không thể xóa tài khoản admin gốc!');
      return;
    }
    Alert.alert('Xác nhận', `Bạn có chắc chắn muốn xóa tài khoản ${user.username}?`, [
      { text: 'Hủy', style: 'cancel' },
      { text: 'Xóa', style: 'destructive', onPress: async () => {
          await deleteUser(user.id);
          loadUsers();
      }}
    ]);
  };

  const renderItem = ({ item }: { item: User }) => (
    <View style={styles.row}>
      <View style={styles.info}>
        <Text style={styles.name}>{item.username}</Text>
        <Text style={[styles.role, { color: item.role === 'admin' ? '#E91E63' : '#4CAF50' }]}>
          Vai trò: {item.role}
        </Text>
      </View>
      <View style={styles.actions}>
        <TouchableOpacity style={styles.btnRole} onPress={() => handleToggleRole(item)}>
          <Text style={styles.btnText}>{item.role === 'admin' ? 'Hạ quyền' : 'Lên Admin'}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btnDelete} onPress={() => handleDelete(item)}>
          <Text style={styles.btnText}>Xóa</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Quản lý Người dùng</Text>

      <FlatList 
        data={users}
        keyExtractor={item => item.id.toString()}
        renderItem={renderItem}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, backgroundColor: '#fff' },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 15, textAlign: 'center' },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 15, borderBottomWidth: 1, borderBottomColor: '#eee' },
  info: { flex: 1 },
  name: { fontSize: 16, fontWeight: 'bold' },
  role: { fontSize: 14, marginTop: 4 },
  actions: { flexDirection: 'row' },
  btnRole: { backgroundColor: '#FF9800', paddingHorizontal: 10, paddingVertical: 8, borderRadius: 5, marginRight: 5 },
  btnDelete: { backgroundColor: '#f44336', paddingHorizontal: 10, paddingVertical: 8, borderRadius: 5 },
  btnText: { color: '#fff', fontSize: 12, fontWeight: 'bold' }
});

export default UserManagementScreen;
