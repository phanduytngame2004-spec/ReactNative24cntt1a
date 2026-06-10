import React, { useCallback } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { HomeStackParamList } from './HomeStackScreen';
import { useAuth } from '../context/AuthContext';

type NavProp = NativeStackNavigationProp<HomeStackParamList>;

const Header = () => {
  const { user, logout } = useAuth();
  const navigation = useNavigation<NavProp>();

  const handleLogout = async () => {
    await logout();
    // AuthContext sẽ clear user → App.tsx tự render AppTabs (đã logout)
  };

  return (
    <View style={styles.wrapper}>
      {/* Dòng trên: thông tin user + nút đăng xuất */}
      <View style={styles.header}>
        <View style={styles.userInfo}>
          {user ? (
            <Text style={styles.userText}>
              👤 <Text style={{ fontWeight: 'bold' }}>{user.username}</Text>{' '}
              <Text style={styles.roleBadge}>({user.role})</Text>
            </Text>
          ) : (
            <Text style={styles.userText}>🧑 Khách</Text>
          )}
        </View>
        {user && (
          <TouchableOpacity onPress={handleLogout} style={styles.logoutBtn}>
            <Text style={styles.logoutText}>Đăng Xuất</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Dòng dưới: menu điều hướng nhanh (chỉ khi đã đăng nhập) */}
      {user && (
        <View style={styles.quickNav}>
          <TouchableOpacity
            style={styles.quickBtn}
            onPress={() => navigation.navigate('CartScreen')}
          >
            <Text style={styles.quickIcon}>🛒</Text>
            <Text style={styles.quickLabel}>Giỏ hàng</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.quickBtn}
            onPress={() => navigation.navigate('OrderHistoryScreen')}
          >
            <Text style={styles.quickIcon}>🕒</Text>
            <Text style={styles.quickLabel}>Lịch sử</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.quickBtn}
            onPress={() => navigation.navigate('UserProfileScreen')}
          >
            <Text style={styles.quickIcon}>⚙️</Text>
            <Text style={styles.quickLabel}>Hồ sơ</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: '#6200ea',
    borderRadius: 10,
    marginHorizontal: 0,
    marginBottom: 4,
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  userInfo: { flex: 1 },
  userText: { color: '#fff', fontSize: 15 },
  roleBadge: { color: '#ffcc80', fontSize: 13 },
  logoutBtn: {
    backgroundColor: '#ff5252',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 8,
  },
  logoutText: { color: '#fff', fontWeight: 'bold', fontSize: 13 },
  quickNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: 'rgba(255,255,255,0.15)',
    paddingVertical: 8,
  },
  quickBtn: { alignItems: 'center' },
  quickIcon: { fontSize: 20 },
  quickLabel: { color: '#fff', fontSize: 11, marginTop: 2 },
});

export default Header;
