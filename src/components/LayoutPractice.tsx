import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image, SafeAreaView } from 'react-native';

// Bài 1: Thiết kế layout gồm 3 vùng bằng nhau theo hướng mặc định (Column)
const Layout1 = () => (
  <View style={styles.layoutContainer}>
    <View style={[styles.box, { backgroundColor: '#FF6B6B' }]}>
      <Text style={styles.boxText}>Vùng 1</Text>
    </View>
    <View style={[styles.box, { backgroundColor: '#4ECDC4' }]}>
      <Text style={styles.boxText}>Vùng 2</Text>
    </View>
    <View style={[styles.box, { backgroundColor: '#45B7D1' }]}>
      <Text style={styles.boxText}>Vùng 3</Text>
    </View>
  </View>
);

// Bài 2: Thiết kế layout gồm 3 vùng bằng nhau theo hướng ngang (Row)
const Layout2 = () => (
  <View style={[styles.layoutContainer, { flexDirection: 'row' }]}>
    <View style={[styles.box, { backgroundColor: '#F9CA24' }]}>
      <Text style={styles.boxText}>Vùng 1</Text>
    </View>
    <View style={[styles.box, { backgroundColor: '#F0932B' }]}>
      <Text style={styles.boxText}>Vùng 2</Text>
    </View>
    <View style={[styles.box, { backgroundColor: '#EB4D4B' }]}>
      <Text style={styles.boxText}>Vùng 3</Text>
    </View>
  </View>
);

// Bài 3: Thiết kế layout Header, Body, Footer
const Layout3 = () => (
  <View style={styles.layoutContainer}>
    {/* Header: gồm logo và banner */}
    <View style={styles.header}>
      <View style={styles.logoContainer}>
        <Image 
          source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }} 
          style={styles.logo} 
          resizeMode="contain"
        />
        <Text style={styles.logoText}>Logo</Text>
      </View>
      <View style={styles.bannerContainer}>
        <Image 
          source={{ uri: 'https://picsum.photos/seed/picsum/600/200' }} 
          style={styles.banner} 
          resizeMode="cover"
        />
        <View style={styles.bannerOverlay}>
          <Text style={styles.bannerText}>Banner Area</Text>
        </View>
      </View>
    </View>

    {/* Body: gồm sidebar và content */}
    <View style={styles.body}>
      <View style={styles.sidebar}>
        <Text style={styles.sidebarTitle}>Sidebar</Text>
        <Text style={styles.sidebarItem}>- Menu 1</Text>
        <Text style={styles.sidebarItem}>- Menu 2</Text>
        <Text style={styles.sidebarItem}>- Menu 3</Text>
      </View>
      <View style={styles.contentArea}>
        <Text style={styles.contentTitle}>Content Area</Text>
        <Text style={styles.contentText}>Đây là nội dung chính của ứng dụng. Flexbox giúp chia bố cục rất dễ dàng trong React Native.</Text>
      </View>
    </View>

    {/* Footer: Chính sách bảo mật và icon MXH */}
    <View style={styles.footer}>
      <Text style={styles.footerText}>© 2026 - Chính sách bảo mật</Text>
      <View style={styles.socialIcons}>
        <Text style={styles.icon}>📘</Text>
        <Text style={styles.icon}>📸</Text>
        <Text style={styles.icon}>🐦</Text>
      </View>
    </View>
  </View>
);

const LayoutPractice = () => {
  const [activeTab, setActiveTab] = useState(1);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.tabs}>
        <TouchableOpacity 
          style={[styles.tab, activeTab === 1 && styles.activeTab]} 
          onPress={() => setActiveTab(1)}
        >
          <Text style={[styles.tabText, activeTab === 1 && styles.activeTabText]}>Bài 1</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.tab, activeTab === 2 && styles.activeTab]} 
          onPress={() => setActiveTab(2)}
        >
          <Text style={[styles.tabText, activeTab === 2 && styles.activeTabText]}>Bài 2</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.tab, activeTab === 3 && styles.activeTab]} 
          onPress={() => setActiveTab(3)}
        >
          <Text style={[styles.tabText, activeTab === 3 && styles.activeTabText]}>Bài 3</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        {activeTab === 1 && <Layout1 />}
        {activeTab === 2 && <Layout2 />}
        {activeTab === 3 && <Layout3 />}
      </View>
    </SafeAreaView>
  );
};

export default LayoutPractice;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  tabs: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  tab: {
    flex: 1,
    paddingVertical: 15,
    alignItems: 'center',
    backgroundColor: '#f9f9f9',
  },
  activeTab: {
    backgroundColor: '#fff',
    borderBottomWidth: 3,
    borderBottomColor: '#4ECDC4',
  },
  tabText: {
    fontSize: 16,
    color: '#666',
    fontWeight: '600',
  },
  activeTabText: {
    color: '#4ECDC4',
  },
  content: {
    flex: 1,
  },
  layoutContainer: {
    flex: 1,
  },
  box: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#fff',
  },
  boxText: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
  },
  // Styles cho Bài 3
  header: {
    flex: 2,
    flexDirection: 'row',
    backgroundColor: '#f0f0f0',
  },
  logoContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRightWidth: 1,
    borderRightColor: '#ddd',
  },
  logo: {
    width: 60,
    height: 60,
  },
  logoText: {
    marginTop: 5,
    fontWeight: 'bold',
    color: '#333',
  },
  bannerContainer: {
    flex: 3,
    position: 'relative',
  },
  banner: {
    width: '100%',
    height: '100%',
  },
  bannerOverlay: {
    position: 'absolute',
    top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  bannerText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  body: {
    flex: 6,
    flexDirection: 'row',
  },
  sidebar: {
    flex: 1,
    backgroundColor: '#2C3E50',
    padding: 15,
  },
  sidebarTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  sidebarItem: {
    color: '#bdc3c7',
    fontSize: 14,
    marginBottom: 10,
  },
  contentArea: {
    flex: 3,
    backgroundColor: '#ECF0F1',
    padding: 20,
  },
  contentTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 10,
  },
  contentText: {
    fontSize: 16,
    color: '#34495E',
    lineHeight: 24,
  },
  footer: {
    flex: 1,
    backgroundColor: '#34495E',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  footerText: {
    color: '#ecf0f1',
    fontSize: 14,
  },
  socialIcons: {
    flexDirection: 'row',
    gap: 15,
  },
  icon: {
    fontSize: 24,
  },
});
