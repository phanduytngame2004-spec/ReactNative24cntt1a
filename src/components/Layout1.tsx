import { Image, ImageSourcePropType, StyleSheet, Text, TouchableOpacity, View, ScrollView, Alert } from 'react-native'
import React from 'react'

interface Product {
  id: string;
  img: ImageSourcePropType;
  title: string;
  price: number;
}

// Tăng số lượng sản phẩm lên 10 để thấy thanh cuộn hoạt động
const productsData: Product[] = [
  { id: '1', img: { uri: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&q=80' }, title: "Áo Thun Nam", price: 19.99 },
  { id: '2', img: { uri: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80' }, title: "Quần Jeans", price: 49.99 },
  { id: '3', img: { uri: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80' }, title: "Giày Thể Thao", price: 89.99 },
  { id: '4', img: { uri: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&q=80' }, title: "Đồng Hồ Nam", price: 199.99 },
  { id: '5', img: { uri: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&q=80' }, title: "Balo Laptop", price: 35.50 },
  { id: '6', img: { uri: 'https://images.unsplash.com/photo-1595225476474-87563907a212?w=400&q=80' }, title: "Mũ Lưỡi Trai", price: 12.99 },
  { id: '7', img: { uri: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&q=80' }, title: "Kính Râm", price: 25.00 },
  { id: '8', img: { uri: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80' }, title: "Ví Da Cao Cấp", price: 55.00 },
  { id: '9', img: { uri: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80' }, title: "Tai Nghe Không Dây", price: 120.00 },
  { id: '10', img: { uri: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&q=80' }, title: "Ốp Lưng Điện Thoại", price: 5.99 },
];

const ProductCard = ({img, title, price}: Product) => {
  // Tạo hàm xử lý khi người dùng ấn nút "Buy Now"
  const handleBuyPress = () => {
    // Hiển thị Popup (Alert) thông báo
    Alert.alert(
      "Thông báo mua hàng", 
      `Bạn đã thêm "${title}" vào giỏ hàng với giá $${price.toFixed(2)}.`
    );
  };

  return (
    <View style={styles.card}>
      <Image style={styles.image} source={img} />
      <View style={styles.cardBody}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.price}>${price.toFixed(2)}</Text>
      </View>
      {/* Gắn sự kiện onPress vào nút */}
      <TouchableOpacity style={styles.button} onPress={handleBuyPress}>
        <Text style={styles.buttonText}>Buy Now</Text>
      </TouchableOpacity>
    </View>
  )
}

const Layout1 = () => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
          <View style={styles.logo}>
            <Text style={{color:'#ffffff'}}>Logo</Text>
          </View>
          <View style={styles.banner}>
            <Image source={{ uri: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=450&q=80' }} style={styles.bannerImage} />
          </View>
      </View>
      
      {/* ScrollView giúp danh sách có thể cuộn lên xuống */}
      <ScrollView style={styles.bodyScroll}>
        <View style={styles.body}>
            {productsData.map((item) => (
              <ProductCard 
                key={item.id} 
                id={item.id}
                img={item.img} 
                title={item.title} 
                price={item.price} 
              />
            ))}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Text>Footer</Text>
      </View>
    </View>
  )
}

export default Layout1

const styles = StyleSheet.create({
    container:{
        flexDirection:'column',
        flex:1,
    },
    header:{
        flexDirection:'row',
        height: 120, // Chỉnh thành chiều cao cố định thay vì flex: 1
        backgroundColor:'#d1ef28',
    },
    logo:{
        flex:2, // Chỉnh tỷ lệ logo / banner cho cân đối
        backgroundColor:'#897cae',
        justifyContent: 'center',
        alignItems: 'center',
    },
    banner:{
        flex:5,
        backgroundColor:'#5d7639',
    },
    bannerImage: {
        width: '100%',
        height: '100%',
        resizeMode: 'cover', // Ảnh tự động vừa vặn với khung
    },
    bodyScroll: {
        flex: 1, // Chiếm toàn bộ phần không gian còn lại ở giữa
    },
    body:{
        flexDirection:'row',
        flexWrap:'wrap',
        justifyContent:'space-around',
        paddingVertical: 15,
        backgroundColor:'#f5f5f5', 
    },
    footer:{
        height: 60, // Chiều cao cố định cho footer
        backgroundColor:'#ff6b6b',
        justifyContent: 'center',
        alignItems: 'center',
    },
    card: {
        width: 120,
        backgroundColor: '#fff',
        borderRadius: 10,
        height: 180,
        marginBottom: 15, 
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        elevation: 3,
    },
    image: {
        width: '100%',
        height: 80,
        borderTopLeftRadius: 10,
        borderTopRightRadius: 10,
    },
    cardBody: {
        padding: 5,
        alignItems: 'center',
    },
    title: {
        fontSize: 14,
        fontWeight: 'bold',
        marginBottom: 2,
        textAlign: 'center', 
    },
    price: {
        fontSize: 13,
        color: '#e74c3c', 
        fontWeight: 'bold',
    },
    button: {
        backgroundColor: '#69f0a3',
        padding: 8,
        borderBottomLeftRadius: 10,
        borderBottomRightRadius: 10,
        marginTop: 'auto', 
    },
    buttonText: {
        color: '#fff',
        fontWeight: 'bold',
        textAlign: 'center',
        fontSize: 12,
    }
})
