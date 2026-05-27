import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ScrollView } from 'react-native';

const CalculatorButtons = () => {
  const [a, setA] = useState('');
  const [b, setB] = useState('');
  const [result, setResult] = useState<string>('');
  const [activeOp, setActiveOp] = useState<string>('');

  const validateAndParse = () => {
    const numA = parseFloat(a);
    const numB = parseFloat(b);

    if (isNaN(numA) || isNaN(numB)) {
      Alert.alert('Lỗi nhập liệu', 'Vui lòng nhập đúng số cho cả a và b!');
      setResult('Lỗi nhập liệu');
      return null;
    }
    return { numA, numB };
  };

  const handleCalculate = (op: string) => {
    const numbers = validateAndParse();
    if (!numbers) return;

    const { numA, numB } = numbers;
    let output = '';
    setActiveOp(op);

    switch (op) {
      case 'add':
        output = `${numA} + ${numB} = ${numA + numB}`;
        break;
      case 'subtract':
        output = `${numA} - ${numB} = ${numA - numB}`;
        break;
      case 'multiply':
        output = `${numA} × ${numB} = ${numA * numB}`;
        break;
      case 'divide':
        if (numB === 0) {
          output = 'Không thể chia cho số 0';
        } else {
          output = `${numA} ÷ ${numB} = ${Number((numA / numB).toFixed(4))}`;
        }
        break;
      case 'compare':
        if (numA > numB) {
          output = `So sánh: ${numA} > ${numB} (Số lớn hơn là ${numA})`;
        } else if (numA < numB) {
          output = `So sánh: ${numA} < ${numB} (Số lớn hơn là ${numB})`;
        } else {
          output = `So sánh: ${numA} = ${numB} (Hai số bằng nhau)`;
        }
        break;
      default:
        break;
    }
    setResult(output);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Bài Tập 1: Máy tính (Dạng Button)</Text>
        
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
              setActiveOp('');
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
              setActiveOp('');
            }}
          />
        </View>

        <Text style={styles.sectionTitle}>Chọn phép tính để xem kết quả:</Text>
        
        {/* Hàng nút bấm thực hiện phép toán */}
        <View style={styles.buttonGrid}>
          <TouchableOpacity 
            style={[styles.opButton, activeOp === 'add' && styles.activeButton, { backgroundColor: '#4CAF50' }]} 
            onPress={() => handleCalculate('add')}
          >
            <Text style={styles.buttonText}>Cộng (+)</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.opButton, activeOp === 'subtract' && styles.activeButton, { backgroundColor: '#FF9800' }]} 
            onPress={() => handleCalculate('subtract')}
          >
            <Text style={styles.buttonText}>Trừ (-)</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.opButton, activeOp === 'multiply' && styles.activeButton, { backgroundColor: '#9C27B0' }]} 
            onPress={() => handleCalculate('multiply')}
          >
            <Text style={styles.buttonText}>Nhân (×)</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.opButton, activeOp === 'divide' && styles.activeButton, { backgroundColor: '#E91E63' }]} 
            onPress={() => handleCalculate('divide')}
          >
            <Text style={styles.buttonText}>Chia (÷)</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity 
          style={[styles.compareButton, activeOp === 'compare' && styles.activeCompareButton]} 
          onPress={() => handleCalculate('compare')}
        >
          <Text style={styles.buttonText}>So sánh (a & b)</Text>
        </TouchableOpacity>

        {/* Kết quả hiển thị */}
        {result !== '' && (
          <View style={styles.resultContainer}>
            <Text style={styles.resultLabel}>Kết quả:</Text>
            <Text style={styles.resultValue}>{result}</Text>
          </View>
        )}
      </View>
    </ScrollView>
  );
};

export default CalculatorButtons;

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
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
    marginBottom: 25,
  },
  inputContainer: {
    marginBottom: 15,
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
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#4a5568',
    marginTop: 15,
    marginBottom: 15,
    textAlign: 'center',
  },
  buttonGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  opButton: {
    width: '48%',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  compareButton: {
    backgroundColor: '#3b82f6',
    width: '100%',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 5,
    marginBottom: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  activeButton: {
    borderWidth: 2.5,
    borderColor: '#000000',
  },
  activeCompareButton: {
    borderWidth: 2.5,
    borderColor: '#000000',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  resultContainer: {
    backgroundColor: '#f0fdf4',
    borderWidth: 1.5,
    borderColor: '#bbf7d0',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginTop: 10,
  },
  resultLabel: {
    fontSize: 14,
    color: '#166534',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  resultValue: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#15803d',
    marginTop: 4,
    textAlign: 'center',
  },
});
