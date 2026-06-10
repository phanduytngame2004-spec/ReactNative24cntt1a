import { StyleSheet, Text, View, Image, FlatList, TouchableOpacity } from 'react-native';
import React from 'react';

const products = [
  { id: '1', name: 'Điện thoại iPhone 15', price: '20.000.000đ', image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&q=80' },
  { id: '2', name: 'Tai nghe Bluetooth', price: '1.200.000đ', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80' },
  { id: '3', name: 'Đồng hồ thông minh', price: '3.500.000đ', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80' },
  { id: '4', name: 'Máy ảnh Mirrorless', price: '15.000.000đ', image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&q=80' },
  { id: '5', name: 'MacBook Air M2', price: '25.000.000đ', image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&q=80' },
  { id: '6', name: 'Bàn phím cơ', price: '2.500.000đ', image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?w=400&q=80' },
];

// Component con: Card
type ProductCardProps = {
  name: string;
  price: string;
  image: string;
};

const ProductCard = ({ name, price, image }: ProductCardProps) => {
  return (
    <View style={styles.card}>
      <Image source={{ uri: image }} style={styles.image} />
      <Text style={styles.name} numberOfLines={2}>{name}</Text>
      <Text style={styles.price}>{price}</Text>
      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Mua ngay</Text>
      </TouchableOpacity>
    </View>
  );
};

const HomePage2 = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.headerTitle}>Danh sách sản phẩm</Text>
      <FlatList
        data={products}
        renderItem={({ item }) => (
          <ProductCard 
            name={item.name} 
            price={item.price} 
            image={item.image} 
          />
        )}
        keyExtractor={item => item.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default HomePage2;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 10,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
    color: '#333',
  },
  row: {
    justifyContent: 'space-between',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 10,
    width: '48%', 
    marginBottom: 15,
    padding: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3, 
  },
  image: {
    width: '100%',
    height: 120,
    borderRadius: 8,
    marginBottom: 10,
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  price: {
    fontSize: 14,
    color: '#ff6b6b',
    fontWeight: '600',
    marginBottom: 10,
  },
  button: {
    backgroundColor: '#0cc2e2',
    paddingVertical: 8,
    borderRadius: 5,
    alignItems: 'center',
    marginTop: 'auto',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
});
