import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './HomeScreen';
import ProductDetailScreen from './ProductDetailScreen';
import { Product } from '../database';
import AdminDashboard from './AdminDashboard';
import CategoryManagementScreen from './CategoryManagementScreen';
import SanphamSqlite from './SanphamSqlite';
import UserManagementScreen from './UserManagementScreen';
import OrderManagementScreen from './OrderManagementScreen';
import CategorySelector from './CategorySelector';
import CartScreen from './CartScreen';
import OrderHistoryScreen from './OrderHistoryScreen';
import UserProfileScreen from './UserProfileScreen';

export type HomeStackParamList = {
  Home: undefined;
  ProductDetail: { product: Product };
  AdminDashboard: undefined;
  CategoryManagementScreen: undefined;
  ProductManagementScreen: { categoryId?: number } | undefined;
  UserManagementScreen: undefined;
  OrderManagementScreen: undefined;
  // Thêm mới
  CategorySelector: undefined;
  CartScreen: undefined;
  OrderHistoryScreen: undefined;
  UserProfileScreen: undefined;
};

const Stack = createNativeStackNavigator<HomeStackParamList>();

const HomeStackScreen = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName="Home">
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="ProductDetail" component={ProductDetailScreen} />
      <Stack.Screen name="AdminDashboard" component={AdminDashboard} />
      <Stack.Screen name="CategoryManagementScreen" component={CategoryManagementScreen} />
      <Stack.Screen name="ProductManagementScreen" component={SanphamSqlite} />
      <Stack.Screen name="UserManagementScreen" component={UserManagementScreen} />
      <Stack.Screen name="OrderManagementScreen" component={OrderManagementScreen} />
      <Stack.Screen name="CategorySelector" component={CategorySelector} />
      <Stack.Screen name="CartScreen" component={CartScreen} />
      <Stack.Screen name="OrderHistoryScreen" component={OrderHistoryScreen} />
      <Stack.Screen name="UserProfileScreen" component={UserProfileScreen} />
    </Stack.Navigator>
  );
};

export default HomeStackScreen;
