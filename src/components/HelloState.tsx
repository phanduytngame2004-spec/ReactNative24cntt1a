import React, { useState } from 'react'
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Alert } from 'react-native'

// 1. Khai báo kiểu dữ liệu cho Props của Component Con (Child)
type Props = {
  name: string;
  age: string;
  onUpdate: (newName: string, newAge: string) => void;
};

// 2. Component Con (Child)
const Child = (props: Props) => {
  // State cục bộ để lưu trữ tên và tuổi mới nhập trong Component Con
  const [newName, setNewName] = useState('');
  const [newAge, setNewAge] = useState('');

  const handleUpdate = () => {
    if (!newName.trim() || !newAge.trim()) {
      Alert.alert('Thông báo', 'Vui lòng nhập đầy đủ tên mới và tuổi mới!');
      return;
    }
    // Gọi callback truyền từ Cha để cập nhật lại State của Cha
    props.onUpdate(newName, newAge);
    // Sau khi truyền xong, xóa trắng input ở con
    setNewName('');
    setNewAge('');
  };

  return (
    <View style={{ borderColor: '#1a08de', borderWidth: 2, padding: 10, margin: 10, borderRadius: 5 }}>
      <Text style={styles.helloText}>Con:</Text>
      
      {/* Hiển thị dữ liệu nhận từ cha thông qua props */}
      <Text style={styles.textInput}>Name nhận từ cha: {props.name}</Text>
      <Text style={styles.textInput}>Age nhận từ cha: {props.age}</Text>

      {/* TextInput nhập tên mới và tuổi mới */}
      <TextInput
        style={styles.textInput}
        placeholder='Nhập tên mới cho cha'
        placeholderTextColor="#a0a0a0"
        value={newName}
        onChangeText={setNewName}
      />
      <TextInput
        style={styles.textInput}
        placeholder='Nhập tuổi mới cho cha'
        placeholderTextColor="#a0a0a0"
        keyboardType='numeric'
        value={newAge}
        onChangeText={setNewAge}
      />

      <View style={{ alignItems: 'center' }}>
        <TouchableOpacity style={styles.containerButton} onPress={handleUpdate}>
          <Text style={{ fontSize: 25, color: '#ffffff' }}>Truyền dữ liệu lên cha</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

// 3. Component Cha (Parent / HelloState)
const HelloState = () => {
  const [name, setName] = useState('Nghia');
  const [age, setAge] = useState('25');

  const handlePrintResult = () => {
    // In ra console log
    console.log('--- KẾT QUẢ TỪ CHA ---');
    console.log(`Tên: ${name}`);
    console.log(`Tuổi: ${age}`);
    console.log('---------------------');

    // Hiển thị alert thông báo
    Alert.alert('Kết quả', `Tên: ${name}\nTuổi: ${age}`);
  };

  // Hàm cập nhật dữ liệu khi Con truyền ngược lên
  const handleUpdateFromChild = (updatedName: string, updatedAge: string) => {
    setName(updatedName);
    setAge(updatedAge);
  };

  return (
    <View style={styles.container}>
      <View style={styles.containerText}>
        <Text style={styles.helloText}>Cha</Text>
      </View>

      <View style={styles.containerInput}>
        <TextInput
          style={styles.textInput}
          placeholder='nhập tên của bạn'
          placeholderTextColor="#a0a0a0"
          value={name}
          onChangeText={setName}
        />
        <TextInput
          style={styles.textInput}
          placeholder='nhập tuổi của bạn'
          placeholderTextColor="#a0a0a0"
          keyboardType='numeric'
          value={age}
          onChangeText={setAge}
        />
      </View>

      <View style={{ alignItems: 'center' }}>
        <TouchableOpacity style={styles.containerButton} onPress={handlePrintResult}>
          <Text style={styles.button}>in kết quả</Text>
        </TouchableOpacity>
      </View>

      {/* Gọi Component Con và truyền Props cùng callback function */}
      <Child name={name} age={age} onUpdate={handleUpdateFromChild} />
    </View>
  )
}

export default HelloState

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#ffffff',
    paddingHorizontal: 10,
  },
  containerText: {
    alignItems: 'center'
  },
  containerInput: {},
  helloText: {
    color: '#1a08de',
    fontSize: 40,
    fontWeight: 'bold',
  },
  textInput: {
    color: '#079cf9',
    fontSize: 22,
    borderWidth: 2,
    borderRadius: 10,
    borderColor: '#f305e3',
    marginTop: 10,
    paddingHorizontal: 15,
    paddingVertical: 8,
  },
  containerButton: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#18bfe0',
    width: '90%',
    height: 50,
    borderRadius: 10,
    marginTop: 15,
  },
  button: {
    fontSize: 25,
    color: '#ffffff',
  }
})
