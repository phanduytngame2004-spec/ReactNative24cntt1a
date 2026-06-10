import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { updateUser, User, getUserById } from '../database';

const UserProfileScreen = () => {
  const [user, setUser] = useState<User | null>(null);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  const navigation = useNavigation();

  useFocusEffect(
    useCallback(() => {
      loadUser();
    }, [])
  );

  const loadUser = async () => {
    try {
      const loggedInUserStr = await AsyncStorage.getItem('loggedInUser');
      if (loggedInUserStr) {
        const loggedInUser = JSON.parse(loggedInUserStr);
        // Refresh from DB to get the latest password
        const freshUser = await getUserById(loggedInUser.id);
        if (freshUser) {
          setUser(freshUser);
        } else {
          setUser(loggedInUser);
        }
      }
    } catch (error) {
      console.error("Failed to load user info", error);
    }
  };

  const handleUpdate = async () => {
    if (!user) return;
    
    if (!newPassword || !confirmPassword) {
      Alert.alert('Lỗi', 'Vui lòng nhập mật khẩu mới và xác nhận!');
      return;
    }

    if (newPassword !== confirmPassword) {
      Alert.alert('Lỗi', 'Mật khẩu xác nhận không khớp!');
      return;
    }

    try {
      const updatedUser = { ...user, password: newPassword };
      await updateUser(updatedUser);
      
      // Update local storage
      await AsyncStorage.setItem('loggedInUser', JSON.stringify(updatedUser));
      
      Alert.alert('Thành công', 'Đổi mật khẩu thành công!');
      setNewPassword('');
      setConfirmPassword('');
      loadUser();
    } catch (error) {
      console.error(error);
      Alert.alert('Lỗi', 'Cập nhật thông tin thất bại');
    }
  };

  if (!user) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.title}>Bạn chưa đăng nhập</Text>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Hồ Sơ Của Tôi</Text>
      </View>

      <View style={styles.card}>
        <View style={styles.avatarPlaceholder}>
          <Text style={styles.avatarText}>{user.username.charAt(0).toUpperCase()}</Text>
        </View>
        <Text style={styles.usernameText}>@{user.username}</Text>
        <Text style={styles.roleText}>Vai trò: {user.role === 'admin' ? 'Quản trị viên' : 'Khách hàng'}</Text>
      </View>

      <View style={styles.formContainer}>
        <Text style={styles.sectionTitle}>Đổi mật khẩu</Text>
        
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Mật khẩu mới</Text>
          <TextInput 
            placeholder="Nhập mật khẩu mới..." 
            style={styles.input} 
            secureTextEntry 
            onChangeText={setNewPassword} 
            value={newPassword} 
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Xác nhận mật khẩu</Text>
          <TextInput 
            placeholder="Nhập lại mật khẩu mới..." 
            style={styles.input} 
            secureTextEntry 
            onChangeText={setConfirmPassword} 
            value={confirmPassword} 
          />
        </View>

        <TouchableOpacity style={styles.button} onPress={handleUpdate}>
          <Text style={styles.buttonText}>Cập Nhật Mật Khẩu</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#f4f6f9',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 20,
    color: '#666',
  },
  header: {
    padding: 20,
    paddingTop: 40,
    backgroundColor: '#FF9800',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
    marginHorizontal: 20,
    marginTop: -20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 4,
  },
  avatarPlaceholder: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#e0e0e0',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
    borderWidth: 3,
    borderColor: '#FF9800',
  },
  avatarText: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#FF9800',
  },
  usernameText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  roleText: {
    fontSize: 14,
    color: '#888',
    marginTop: 5,
  },
  formContainer: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 25,
    margin: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    paddingBottom: 10,
  },
  inputGroup: {
    marginBottom: 15,
  },
  label: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#555',
    marginBottom: 8,
  },
  input: { 
    width: '100%', 
    padding: 12, 
    backgroundColor: '#f9f9f9',
    borderWidth: 1, 
    borderColor: '#e0e0e0', 
    borderRadius: 10, 
    fontSize: 16,
  },
  button: { 
    backgroundColor: '#FF9800', 
    padding: 15, 
    borderRadius: 10, 
    marginTop: 10, 
    alignItems: 'center',
  },
  buttonText: { 
    color: 'white', 
    fontWeight: 'bold', 
    fontSize: 16,
  },
});

export default UserProfileScreen;
