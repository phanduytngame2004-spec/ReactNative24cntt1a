import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet, Alert } from 'react-native';
import { Category, fetchCategories, addCategory, updateCategory, deleteCategory } from '../database';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { HomeStackParamList } from './HomeStackScreen';

const CategoryManagementScreen = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [name, setName] = useState('');
  const [editingId, setEditingId] = useState<number | null>(null);

  const navigation = useNavigation<NativeStackNavigationProp<HomeStackParamList>>();

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    const data = await fetchCategories();
    setCategories(data);
  };

  const handleSave = async () => {
    if (!name.trim()) {
      Alert.alert('Lỗi', 'Vui lòng nhập tên danh mục');
      return;
    }
    if (editingId) {
      await updateCategory(editingId, name);
      setEditingId(null);
    } else {
      await addCategory(name);
    }
    setName('');
    loadCategories();
  };

  const handleEdit = (cat: Category) => {
    setEditingId(cat.id);
    setName(cat.name);
  };

  const handleDelete = (id: number) => {
    Alert.alert('Xác nhận', 'Bạn có chắc chắn muốn xóa danh mục này? Các sản phẩm thuộc danh mục cũng có thể bị ảnh hưởng.', [
      { text: 'Hủy', style: 'cancel' },
      { text: 'Xóa', style: 'destructive', onPress: async () => {
          await deleteCategory(id);
          loadCategories();
      }}
    ]);
  };

  const renderItem = ({ item }: { item: Category }) => (
    <View style={styles.row}>
      <View style={styles.info}>
        <Text style={styles.name}>{item.name}</Text>
      </View>
      <View style={styles.actions}>
        <TouchableOpacity style={styles.btnEdit} onPress={() => handleEdit(item)}>
          <Text style={styles.btnText}>Sửa</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btnDelete} onPress={() => handleDelete(item.id)}>
          <Text style={styles.btnText}>Xóa</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.btnAddProd} 
          onPress={() => navigation.navigate('ProductManagementScreen', { categoryId: item.id })}
        >
          <Text style={styles.btnText}>+ SP</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Quản lý Danh mục</Text>
      
      <View style={styles.form}>
        <TextInput 
          placeholder="Tên danh mục" 
          style={styles.input} 
          value={name} 
          onChangeText={setName} 
        />
        <View style={styles.formActions}>
          <TouchableOpacity style={styles.btnSave} onPress={handleSave}>
            <Text style={styles.btnText}>{editingId ? 'Cập nhật' : 'Thêm mới'}</Text>
          </TouchableOpacity>
          {editingId && (
            <TouchableOpacity style={styles.btnCancel} onPress={() => { setEditingId(null); setName(''); }}>
              <Text style={styles.btnText}>Hủy</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      <FlatList 
        data={categories}
        keyExtractor={item => item.id.toString()}
        renderItem={renderItem}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, backgroundColor: '#fff' },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 15, textAlign: 'center' },
  form: { marginBottom: 20, padding: 15, backgroundColor: '#f9f9f9', borderRadius: 10 },
  input: { borderWidth: 1, borderColor: '#ddd', padding: 10, borderRadius: 5, marginBottom: 10, backgroundColor: '#fff' },
  formActions: { flexDirection: 'row', justifyContent: 'space-between' },
  btnSave: { flex: 1, backgroundColor: '#4CAF50', padding: 12, borderRadius: 5, alignItems: 'center', marginRight: 5 },
  btnCancel: { flex: 1, backgroundColor: '#9e9e9e', padding: 12, borderRadius: 5, alignItems: 'center', marginLeft: 5 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 15, borderBottomWidth: 1, borderBottomColor: '#eee' },
  info: { flex: 1 },
  name: { fontSize: 16, fontWeight: 'bold' },
  actions: { flexDirection: 'row' },
  btnEdit: { backgroundColor: '#2196F3', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 5, marginRight: 5 },
  btnDelete: { backgroundColor: '#f44336', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 5, marginRight: 5 },
  btnAddProd: { backgroundColor: '#FF9800', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 5 },
  btnText: { color: '#fff', fontSize: 12, fontWeight: 'bold' }
});

export default CategoryManagementScreen;
