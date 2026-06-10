import React from 'react';
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { RouteProp, useRoute, useNavigation } from '@react-navigation/native';
import { HomeStackParamList } from './HomeStackScreen';
import { addToCart } from '../database';
import AsyncStorage from '@react-native-async-storage/async-storage';

type ProductDetailRouteProp = RouteProp<HomeStackParamList, 'ProductDetail'>;

const ProductDetailScreen = () => {
  const route = useRoute<ProductDetailRouteProp>();
  const navigation = useNavigation();
  const { product } = route.params;

  const handleAddToCart = async () => {
    try {
      const userStr = await AsyncStorage.getItem('loggedInUser');
      if (!userStr) {
        Alert.alert('Chưa đăng nhập', 'Vui lòng đăng nhập để thêm vào giỏ hàng.');
        return;
      }
      const user = JSON.parse(userStr);
      await addToCart(user.id, product.id, 1);
      Alert.alert('Thành công', 'Đã thêm sản phẩm vào giỏ hàng!');
    } catch (error) {
      console.error(error);
      Alert.alert('Lỗi', 'Không thể thêm vào giỏ hàng.');
    }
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

  const getDescription = (product: any) => {
    switch (product.categoryId) {
      case 1:
        return 'Sản phẩm áo này được may từ chất liệu cotton 100% cao cấp, mang lại cảm giác thoáng mát, thấm hút mồ hôi tốt. Kiểu dáng thời trang, dễ dàng phối hợp với nhiều loại quần, váy khác nhau, phù hợp đi làm, đi chơi.';
      case 2:
        return 'Đôi giày sneaker sở hữu thiết kế năng động, trẻ trung. Đế giày êm ái, chống trơn trượt, giúp bạn tự tin di chuyển cả ngày dài. Chất liệu bền bỉ, dễ dàng vệ sinh.';
      case 3:
        return 'Balo đa năng với nhiều ngăn chứa tiện dụng, phù hợp cho học sinh, sinh viên và dân văn phòng. Chất liệu vải chống thấm nước, bảo vệ đồ đạc an toàn ngay cả khi trời mưa nhỏ. Quai đeo trợ lực êm ái.';
      case 4:
        return 'Mũ lưỡi trai phong cách cá tính, giúp che nắng hiệu quả và tạo điểm nhấn cho trang phục. Chất liệu vải kaki bền đẹp, khóa điều chỉnh kích thước phía sau tiện lợi.';
      case 5:
        return 'Túi xách thiết kế thanh lịch, sang trọng. Không gian túi rộng rãi, có thể đựng được nhiều vật dụng cá nhân như ví, điện thoại, mỹ phẩm. Chất liệu da tổng hợp cao cấp, chống trầy xước.';
      default:
        return 'Sản phẩm chính hãng với thiết kế tinh tế, chất lượng vượt trội, mang đến sự tiện dụng và phong cách cho người sử dụng.';
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image source={getImageSource(product.img)} style={styles.image} />
      <Text style={styles.name}>{product.name}</Text>
      <Text style={styles.price}>{product.price.toLocaleString()} đ</Text>
      
      <View style={styles.descContainer}>
        <Text style={styles.descTitle}>Giới thiệu chi tiết:</Text>
        <Text style={styles.descText}>{getDescription(product)}</Text>
      </View>
      
      <TouchableOpacity style={styles.addToCartBtn} onPress={handleAddToCart}>
        <Text style={styles.btnText}>Thêm vào giỏ hàng</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { padding: 16, alignItems: 'center' },
  image: { width: 200, height: 200, marginBottom: 20, borderRadius: 10 },
  name: { fontSize: 24, fontWeight: 'bold', marginBottom: 10, textAlign: 'center' },
  price: { fontSize: 20, color: '#E91E63', marginBottom: 15, fontWeight: 'bold' },
  descContainer: { width: '100%', padding: 15, backgroundColor: '#f9f9f9', borderRadius: 8, marginBottom: 25 },
  descTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 8, color: '#333' },
  descText: { fontSize: 15, color: '#555', lineHeight: 22 },
  addToCartBtn: { backgroundColor: '#FF9800', paddingHorizontal: 30, paddingVertical: 15, borderRadius: 30, width: '100%', alignItems: 'center' },
  btnText: { color: 'white', fontWeight: 'bold', fontSize: 18 }
});

export default ProductDetailScreen;
