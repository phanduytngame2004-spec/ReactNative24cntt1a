import { FlatList, StyleSheet, Image, Text, TouchableOpacity, View, TextInput, Alert, PermissionsAndroid, Platform, Modal, ScrollView } from 'react-native';
import React, { useEffect, useState } from 'react';
import { Product, Category, initDatabase, fetchProducts, fetchCategories, addProduct, updateProduct, deleteProduct, searchProductsByNameOrCategory } from '../database';
import { Picker } from '@react-native-picker/picker';
import { launchImageLibrary, launchCamera } from 'react-native-image-picker';
import { useRoute } from '@react-navigation/native';

const SanphamSqlite = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [isImageModalVisible, setImageModalVisible] = useState(false);

  const sampleImages = [
    'shopping.webp',
    'shopping_1.webp',
    'shopping_2.webp',
    'shopping_3.webp',
    'shopping_4.webp',
    'hinh1.jpg'
  ];
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [categoryId, setCategoryId] = useState<number>(1);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [selectedImage, setSelectedImage] = useState<string>('hinh1.jpg');
  const [searchKeyword, setSearchKeyword] = useState('');

  // Lấy categoryId từ params nếu có (từ màn hình Quản lý danh mục truyền sang)
  const route = useRoute<any>();
  const initialCategoryId = route.params?.categoryId || 1;

  useEffect(() => {
    setCategoryId(initialCategoryId);
  }, [initialCategoryId]);

  useEffect(() => {
    initDatabase(() => {
      loadData();
    });
  }, []);

  const loadData = async () => {
    const cats = await fetchCategories();
    const prods = await fetchProducts();
    setCategories(cats);
    setProducts(prods.reverse());
  };

  // Nút Mở tùy chọn chọn ảnh
  const pickImage = () => {
    Alert.alert(
      'Chọn hình ảnh',
      'Bạn muốn chọn ảnh từ đâu?',
      [
        { text: 'Thư mục images', onPress: () => setImageModalVisible(true) },
        { text: 'Thư viện trong máy', onPress: openGallery },
        { text: 'Chụp ảnh mới', onPress: openCamera },
        { text: 'Hủy', style: 'cancel' }
      ]
    );
  };

  // Mở camera chụp ảnh (hoạt động tốt trên cả máy ảo)
  const openCamera = async () => {
    try {
      // Xin quyền camera trước khi mở (bắt buộc khi đã khai báo trong AndroidManifest)
      if (Platform.OS === 'android') {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.CAMERA,
          {
            title: 'Quyền sử dụng Camera',
            message: 'Ứng dụng cần quyền Camera để chụp ảnh sản phẩm',
            buttonPositive: 'Đồng ý',
            buttonNegative: 'Từ chối',
          },
        );
        if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
          Alert.alert('Lỗi', 'Bạn cần cấp quyền Camera để chụp ảnh');
          return;
        }
      }

      const result = await launchCamera({
        mediaType: 'photo',
        quality: 0.8,
        saveToPhotos: true,
      });

      if (result.didCancel) return;
      if (result.errorCode) {
        Alert.alert('Lỗi', 'Không thể chụp ảnh: ' + (result.errorMessage || result.errorCode));
        return;
      }

      if (result.assets && result.assets.length > 0 && result.assets[0].uri) {
        setSelectedImage(result.assets[0].uri);
      }
    } catch (error: any) {
      Alert.alert('Lỗi', 'Không thể mở camera: ' + error.message);
    }
  };

  // Mở thư viện ảnh trong máy (ảnh LOCAL, không phải Google Photos cloud)
  const openGallery = async () => {
    try {
      const result = await launchImageLibrary({
        mediaType: 'photo',
        quality: 0.8,
        selectionLimit: 1,
      });

      if (result.didCancel) return;
      if (result.errorCode) {
        Alert.alert('Lỗi', 'Không thể chọn ảnh: ' + (result.errorMessage || result.errorCode));
        return;
      }

      if (result.assets && result.assets.length > 0 && result.assets[0].uri) {
        setSelectedImage(result.assets[0].uri);
      }
    } catch (error: any) {
      Alert.alert('Lỗi', 'Không thể mở thư viện ảnh: ' + error.message);
    }
  };

  // Hàm thêm hoặc cập nhật sản phẩm
  const handleSave = async () => {
    if (!name || !price) {
      Alert.alert('Lỗi', 'Vui lòng nhập đủ tên và giá sản phẩm');
      return;
    }

    const prodData = {
      name,
      price: parseFloat(price),
      img: selectedImage,
      categoryId: categoryId,
    };

    if (editingId) {
      await updateProduct({ id: editingId, ...prodData });
      Alert.alert('Thành công', 'Đã cập nhật sản phẩm');
    } else {
      await addProduct(prodData);
      Alert.alert('Thành công', 'Đã thêm sản phẩm');
    }

    resetForm();
    loadData();
  };

  // Hàm bấm nút Sửa: Đổ dữ liệu sản phẩm lên form
  const handleEdit = (item: Product) => {
    setEditingId(item.id);
    setName(item.name);
    setPrice(item.price.toString());
    setCategoryId(item.categoryId);
    setSelectedImage(item.img);
  };

  // Hàm bấm nút Xoá: Hiện hộp thoại xác nhận rồi xoá
  const handleDelete = (id: number) => {
    Alert.alert('Xác nhận', 'Bạn có chắc chắn muốn xoá sản phẩm này?', [
      { text: 'Hủy', style: 'cancel' },
      {
        text: 'Xoá',
        style: 'destructive',
        onPress: async () => {
          await deleteProduct(id);
          loadData();
        },
      },
    ]);
  };

  // Hàm tìm kiếm sản phẩm
  const handleSearch = async (text: string) => {
    setSearchKeyword(text);
    if (text.trim() === '') {
      loadData();
    } else {
      const results = await searchProductsByNameOrCategory(text);
      setProducts(results);
    }
  };

  // Hàm reset form về trạng thái ban đầu
  const resetForm = () => {
    setEditingId(null);
    setName('');
    setPrice('');
    setCategoryId(1);
    setSelectedImage('hinh1.jpg');
  };

  // Hàm ánh xạ hình ảnh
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
      case 'hinh1.jpg': return require('../images/hinh1.jpg');
      default: return require('../images/hinh1.jpg');
    }
  };

  const handleSelectSampleImage = (imgName: string) => {
    setSelectedImage(imgName);
    setImageModalVisible(false);
  };

  // Hàm renderItem để hiển thị từng sản phẩm trong danh sách
  const renderItem = ({ item }: { item: Product }) => (
    <View style={styles.card}>
      <TouchableOpacity>
        <Image source={getImageSource(item.img)} style={styles.image} />
      </TouchableOpacity>
      <View style={styles.cardInfo}>
        <Text style={styles.productName}>{item.name}</Text>
        <Text style={styles.productPrice}>{item.price.toLocaleString()} đ</Text>
        <View style={styles.iconRow}>
          <TouchableOpacity onPress={() => handleEdit(item)}>
            <Text style={styles.icon}>✏️</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => handleDelete(item.id)}>
            <Text style={styles.icon}>❌</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Quản lý sản phẩm</Text>

      {/* Form nhập liệu */}
      <TextInput
        style={styles.input}
        placeholder="Tên sản phẩm"
        value={name}
        onChangeText={setName}
      />
      <TextInput
        style={styles.input}
        placeholder="Giá sản phẩm"
        keyboardType="numeric"
        value={price}
        onChangeText={setPrice}
      />

      {/* Dropdown chọn loại sản phẩm */}
      <View style={styles.pickerContainer}>
        <Picker
          selectedValue={categoryId}
          onValueChange={(itemValue) => setCategoryId(itemValue)}
          style={styles.picker}
        >
          {categories.map(cat => (
            <Picker.Item key={cat.id} label={cat.name} value={cat.id} />
          ))}
        </Picker>
      </View>

      {/* Nút chọn hình ảnh */}
      <TouchableOpacity style={styles.imageButton} onPress={pickImage}>
        <Text style={styles.imageButtonText}>Chọn hình ảnh</Text>
      </TouchableOpacity>

      {/* Hiển thị ảnh đã chọn (preview) */}
      {selectedImage ? (
        <Image 
          source={getImageSource(selectedImage)} 
          style={styles.previewImage} 
        />
      ) : null}

      {/* Nút Thêm / Cập nhật */}
      <TouchableOpacity style={styles.button} onPress={handleSave}>
        <Text style={styles.buttonText}>
          {editingId ? 'Cập nhật sản phẩm' : 'Thêm sản phẩm'}
        </Text>
      </TouchableOpacity>

      {/* Nút Hủy sửa (chỉ hiện khi đang sửa) */}
      {editingId && (
        <TouchableOpacity style={[styles.button, { backgroundColor: '#95a5a6', marginTop: 0, marginBottom: 10 }]} onPress={resetForm}>
          <Text style={styles.buttonText}>Hủy sửa</Text>
        </TouchableOpacity>
      )}

      {/* Ô tìm kiếm */}
      <TextInput
        style={styles.input}
        placeholder="Tìm theo tên sản phẩm hoặc loại"
        value={searchKeyword}
        onChangeText={handleSearch}
      />

      {/* Danh sách sản phẩm */}
      <FlatList
        data={products}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 100 }}
        ListEmptyComponent={<Text style={{ textAlign: 'center', marginTop: 20 }}>Không có sản phẩm nào</Text>}
      />

      {/* Modal chọn ảnh mẫu */}
      <Modal visible={isImageModalVisible} animationType="slide" transparent={true}>
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Chọn ảnh từ thư mục images</Text>
            <ScrollView contentContainerStyle={styles.sampleImageContainer}>
              {sampleImages.map((imgName, idx) => (
                <TouchableOpacity 
                  key={idx} 
                  style={styles.sampleImageWrapper}
                  onPress={() => handleSelectSampleImage(imgName)}
                >
                  <Image source={getImageSource(imgName)} style={styles.sampleImage} />
                  <Text style={styles.sampleImageText}>{imgName}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
            <TouchableOpacity style={[styles.button, { backgroundColor: '#f44336' }]} onPress={() => setImageModalVisible(false)}>
              <Text style={styles.buttonText}>Đóng</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default SanphamSqlite;

const styles = StyleSheet.create({
  container: { padding: 16, paddingBottom: 100, flex: 1, backgroundColor: '#f8f9fa' },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 16, textAlign: 'center' },
  input: {
    height: 40, borderWidth: 1, borderColor: '#aaa',
    borderRadius: 6, paddingHorizontal: 10, marginBottom: 10, backgroundColor: '#fff',
  },
  pickerContainer: {
    borderWidth: 1, borderColor: '#aaa', borderRadius: 6,
    marginBottom: 10, backgroundColor: '#fff', overflow: 'hidden',
  },
  picker: {
    height: 50, width: '100%',
  },
  card: {
    flexDirection: 'row', borderWidth: 1,
    borderColor: '#ccc', borderRadius: 8,
    marginBottom: 12, overflow: 'hidden', backgroundColor: '#fff',
  },
  image: { width: 80, height: 80 },
  cardInfo: { flex: 1, padding: 10, justifyContent: 'center' },
  productName: { fontSize: 16, fontWeight: 'bold' },
  productPrice: { fontSize: 14, color: '#E91E63', marginBottom: 5 },
  iconRow: { flexDirection: 'row', marginTop: 10 },
  icon: { fontSize: 20, marginHorizontal: 10 },
  imageButton: {
    backgroundColor: '#c0392b',
    padding: 10,
    borderRadius: 6,
    alignItems: 'center',
    marginBottom: 10,
  },
  imageButtonText: { color: '#fff', fontWeight: 'bold' },
  previewImage: {
    width: 100, height: 100, borderRadius: 8, alignSelf: 'center', marginBottom: 10,
  },
  button: {
    backgroundColor: '#28a', padding: 10,
    borderRadius: 6, alignItems: 'center', marginBottom: 20,
  },
  buttonText: { color: '#fff', fontWeight: 'bold' },
  
  modalContainer: { flex: 1, justifyContent: 'center', backgroundColor: 'rgba(0,0,0,0.5)' },
  modalContent: { backgroundColor: 'white', margin: 20, borderRadius: 10, padding: 20, maxHeight: '80%' },
  modalTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 15, textAlign: 'center' },
  sampleImageContainer: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center' },
  sampleImageWrapper: { margin: 10, alignItems: 'center' },
  sampleImage: { width: 80, height: 80, borderRadius: 10, resizeMode: 'cover' },
  sampleImageText: { fontSize: 12, marginTop: 5, color: '#555' }
});
