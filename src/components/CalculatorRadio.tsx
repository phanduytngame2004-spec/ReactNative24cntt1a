import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';

const CalculatorRadio = () => {
  const [a, setA] = useState('');
  const [b, setB] = useState('');
  const [operation, setOperation] = useState<string | null>(null);
  const [result, setResult] = useState<string>('');

  const parseNumbers = () => {
    const numA = parseFloat(a);
    const numB = parseFloat(b);

    if (isNaN(numA) || isNaN(numB)) {
      setResult('Vui lòng nhập đúng số!');
      Alert.alert('Thông báo', 'Vui lòng nhập đúng số!');
      return null;
    }

    return { numA, numB };
  };

  const handleCalculate = () => {
    if (!operation) {
      Alert.alert('Thông báo', 'Vui lòng chọn phép toán trước khi tính!');
      return;
    }

    const values = parseNumbers();
    if (!values) return;

    const { numA, numB } = values;
    let output = '';

    switch (operation) {
      case 'add':
        output = `Tổng: ${numA + numB}`;
        break;
      case 'subtract':
        output = `Hiệu: ${numA - numB}`;
        break;
      case 'multiply':
        output = `Tích: ${numA * numB}`;
        break;
      case 'divide':
        output = numB === 0 ? 'Không thể chia cho 0' : `Thương: ${Number((numA / numB).toFixed(4))}`;
        break;
      case 'compare':
        output =
          numA > numB
            ? `Số lớn hơn là: ${numA}`
            : numA < numB
            ? `Số lớn hơn là: ${numB}`
            : 'Hai số bằng nhau';
        break;
      default:
        output = 'Phép toán không hợp lệ';
    }

    setResult(output);
  };

  const operations = [
    { label: 'Cộng', value: 'add' },
    { label: 'Trừ', value: 'subtract' },
    { label: 'Nhân', value: 'multiply' },
    { label: 'Chia', value: 'divide' },
    { label: 'So sánh', value: 'compare' },
  ];

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Bài Tập 2: Máy tính (Dạng Radio)</Text>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Số a:</Text>
          <TextInput
            style={styles.input}
            placeholder="Nhập số a"
            placeholderTextColor="#999"
            keyboardType="numeric"
            value={a}
            onChangeText={(val) => {
              setA(val);
              setResult('');
            }}
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Số b:</Text>
          <TextInput
            style={styles.input}
            placeholder="Nhập số b"
            placeholderTextColor="#999"
            keyboardType="numeric"
            value={b}
            onChangeText={(val) => {
              setB(val);
              setResult('');
            }}
          />
        </View>

        <Text style={styles.sectionLabel}>Chọn phép toán:</Text>
        <View style={styles.radioGroup}>
          {operations.map((op) => (
            <TouchableOpacity
              key={op.value}
              style={styles.radioItem}
              activeOpacity={0.7}
              onPress={() => {
                setOperation(op.value);
                setResult('');
              }}
            >
              {/* Vòng tròn Radio Button */}
              <View style={styles.radioCircle}>
                {operation === op.value && <View style={styles.radioDot} />}
              </View>
              <Text style={[styles.radioLabel, operation === op.value && styles.activeRadioLabel]}>
                {op.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity style={styles.calcButton} onPress={handleCalculate} activeOpacity={0.8}>
          <Text style={styles.calcButtonText}>Tính</Text>
        </TouchableOpacity>

        {result !== '' && (
          <View style={styles.resultContainer}>
            <Text style={styles.resultText}>{result}</Text>
          </View>
        )}
      </View>
    </ScrollView>
  );
};

export default CalculatorRadio;

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    justifyContent: 'center',
    backgroundColor: '#f5f7fb',
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.08,
    shadowRadius: 15,
    elevation: 8,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1a202c',
    textAlign: 'center',
    marginBottom: 20,
  },
  inputContainer: {
    marginBottom: 10,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#4a5568',
    marginBottom: 6,
  },
  input: {
    borderWidth: 1.5,
    borderColor: '#e2e8f0',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 18,
    color: '#2d3748',
    backgroundColor: '#f8fafc',
  },
  sectionLabel: {
    marginTop: 15,
    fontSize: 16,
    fontWeight: '600',
    color: '#4a5568',
    marginBottom: 10,
  },
  radioGroup: {
    marginTop: 5,
    backgroundColor: '#f8fafc',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: '#edf2f7',
  },
  radioItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
  },
  radioCircle: {
    height: 22,
    width: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: '#007AFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  radioDot: {
    height: 12,
    width: 12,
    borderRadius: 6,
    backgroundColor: '#007AFF',
  },
  radioLabel: {
    fontSize: 17,
    color: '#4a5568',
  },
  activeRadioLabel: {
    color: '#007AFF',
    fontWeight: '600',
  },
  calcButton: {
    marginTop: 25,
    backgroundColor: '#007AFF',
    paddingVertical: 15,
    borderRadius: 12,
    shadowColor: '#007AFF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 4,
  },
  calcButtonText: {
    color: 'white',
    textAlign: 'center',
    fontSize: 18,
    fontWeight: 'bold',
  },
  resultContainer: {
    backgroundColor: '#f0fdf4',
    borderWidth: 1.5,
    borderColor: '#bbf7d0',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginTop: 20,
  },
  resultText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#15803d',
    textAlign: 'center',
  },
});
