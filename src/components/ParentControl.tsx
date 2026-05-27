import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import LightControl from './LightControl';

const ParentControl = () => {
  // State quản lý Trạng thái đèn (Bật/Tắt) và Độ sáng (0 -> 100)
  const [isOn, setIsOn] = useState<boolean>(false);
  const [brightness, setBrightness] = useState<number>(50); // Mặc định ở mức trung bình 50

  // Callback lật trạng thái đèn Bật <=> Tắt
  const handleToggle = () => {
    setIsOn((prev) => !prev);
  };

  // Callback tăng độ sáng (tối đa 100, bước nhảy 10)
  const handleIncrease = () => {
    if (!isOn) return; // Nếu tắt thì không làm gì
    setBrightness((prev) => {
      const next = prev + 10;
      return next > 100 ? 100 : next;
    });
  };

  // Callback giảm độ sáng (tối thiểu 0, bước nhảy 10)
  const handleDecrease = () => {
    if (!isOn) return; // Nếu tắt thì không làm gì
    setBrightness((prev) => {
      const next = prev - 10;
      return next < 0 ? 0 : next;
    });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>
        {/* Header khu vực CHA */}
        <Text style={styles.sectionHeader}>===== COMPONENT CHA =====</Text>

        {/* Hiển thị trạng thái hiện tại quản lý bởi CHA */}
        <View style={styles.infoArea}>
          <Text style={styles.infoText}>
            Trạng thái đèn:{' '}
            <Text style={isOn ? styles.statusOn : styles.statusOff}>
              {isOn ? 'Đang Bật' : 'Đang Tắt'}
            </Text>
          </Text>

          <Text style={styles.infoText}>
            Độ sáng hiện tại:{' '}
            <Text style={styles.brightValue}>{brightness}%</Text>
          </Text>
        </View>

        {/* Gọi Component CON và truyền dữ liệu kèm callbacks */}
        <LightControl
          isOn={isOn}
          brightness={brightness}
          onToggle={handleToggle}
          onIncrease={handleIncrease}
          onDecrease={handleDecrease}
        />
      </View>
    </ScrollView>
  );
};

export default ParentControl;

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: '#f1f5f9',
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 24,
    padding: 20,
    width: '100%',
    maxWidth: 450,
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.08,
    shadowRadius: 20,
    elevation: 8,
    borderWidth: 2,
    borderColor: '#e2e8f0',
  },
  sectionHeader: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0f172a',
    textAlign: 'center',
    marginBottom: 20,
    letterSpacing: 2,
  },
  infoArea: {
    backgroundColor: '#f8fafc',
    borderRadius: 16,
    padding: 16,
    borderWidth: 2,
    borderColor: '#e2e8f0',
    marginBottom: 10,
  },
  infoText: {
    fontSize: 16,
    color: '#334155',
    marginVertical: 6,
    fontWeight: 'bold',
  },
  brightValue: {
    color: '#3b82f6',
    fontSize: 18,
  },
  statusOn: {
    color: '#10b981', // Xanh khi bật
    fontSize: 18,
  },
  statusOff: {
    color: '#ef4444', // Đỏ khi tắt
    fontSize: 18,
  },
});
