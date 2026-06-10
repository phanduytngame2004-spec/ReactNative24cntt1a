import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ViewStyle } from 'react-native';

type LightControlProps = {
  isOn: boolean;
  brightness: number;
  onToggle: () => void;
  onIncrease: () => void;
  onDecrease: () => void;
};

const LightControl = ({ isOn, brightness, onToggle, onIncrease, onDecrease }: LightControlProps) => {
  // Bóng đèn vẽ bằng View với hiệu ứng đổ bóng tùy thuộc độ sáng khi bật
  const bulbGlowStyle: ViewStyle = isOn 
    ? {
        backgroundColor: `rgba(255, 215, 0, ${Math.max(brightness / 100, 0.1)})`,
        shadowColor: '#FFD700',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: brightness / 100, // Độ mờ của bóng phản ánh độ sáng
        shadowRadius: (brightness / 10) * 3, // Bán kính bóng phản ánh độ sáng
        elevation: Math.round(brightness / 10) + 2, // Dành cho Android
      }
    : {
        backgroundColor: '#718096',
        shadowColor: 'transparent',
        shadowOpacity: 0,
        shadowRadius: 0,
        elevation: 0,
      };

  return (
    <View style={styles.childBox}>
      {/* Header khu vực */}
      <Text style={styles.sectionHeader}>===== COMPONENT CON =====</Text>

      {/* Minh họa bóng đèn thông minh */}
      <View style={styles.bulbContainer}>
        <View style={[styles.bulbGlass, bulbGlowStyle]} />
        <View style={styles.bulbBase1} />
        <View style={styles.bulbBase2} />
        {isOn && (
          <Text style={[styles.glowText, { opacity: brightness / 100 }]}>
            {brightness}%
          </Text>
        )}
      </View>

      {/* Hiển thị thông tin nhận được */}
      <View style={styles.infoArea}>
        <Text style={styles.infoText}>
          Trạng thái nhận được:{' '}
          <Text style={isOn ? styles.statusOn : styles.statusOff}>
            {isOn ? 'BẬT' : 'TẮT'}
          </Text>
        </Text>
        <Text style={styles.infoText}>
          Độ sáng nhận được:{' '}
          <Text style={styles.brightValue}>{brightness}%</Text>
        </Text>
      </View>

      {/* Các nút chức năng gửi sự kiện lên cha */}
      <View style={styles.btnRow}>
        <TouchableOpacity 
          style={[styles.btn, isOn ? styles.btnOff : styles.btnOn]} 
          onPress={onToggle}
          activeOpacity={0.7}
        >
          <Text style={styles.btnText}>{isOn ? 'Tắt Đèn' : 'Bật Đèn'}</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.btnRow}>
        <TouchableOpacity
          style={[styles.btn, styles.btnAdjust, (!isOn || brightness >= 100) && styles.btnDisabled]}
          onPress={onIncrease}
          disabled={!isOn || brightness >= 100}
          activeOpacity={0.7}
        >
          <Text style={styles.btnText}>Tăng Độ Sáng (+10)</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.btn, styles.btnAdjust, (!isOn || brightness <= 0) && styles.btnDisabled]}
          onPress={onDecrease}
          disabled={!isOn || brightness <= 0}
          activeOpacity={0.7}
        >
          <Text style={styles.btnText}>Giảm Độ Sáng (-10)</Text>
        </TouchableOpacity>
      </View>

      {/* Cảnh báo khi đèn tắt không tăng giảm được độ sáng */}
      {!isOn && (
        <Text style={styles.warningText}>
          * Đèn đang Tắt, vui lòng Bật đèn để điều chỉnh độ sáng
        </Text>
      )}
    </View>
  );
};

export default LightControl;

const styles = StyleSheet.create({
  childBox: {
    backgroundColor: '#f8fafc',
    borderWidth: 2,
    borderColor: '#3b82f6',
    borderRadius: 16,
    padding: 16,
    marginTop: 20,
    width: '100%',
  },
  sectionHeader: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#3b82f6',
    textAlign: 'center',
    marginBottom: 15,
    letterSpacing: 1.5,
  },
  bulbContainer: {
    alignItems: 'center',
    marginVertical: 15,
    position: 'relative',
  },
  bulbGlass: {
    width: 70,
    height: 70,
    borderRadius: 35,
    borderWidth: 2,
    borderColor: '#cbd5e1',
  },
  bulbBase1: {
    width: 30,
    height: 12,
    backgroundColor: '#94a3b8',
    marginTop: -2,
    borderBottomLeftRadius: 4,
    borderBottomRightRadius: 4,
  },
  bulbBase2: {
    width: 16,
    height: 8,
    backgroundColor: '#475569',
    marginTop: 1,
    borderBottomLeftRadius: 4,
    borderBottomRightRadius: 4,
  },
  glowText: {
    position: 'absolute',
    top: 24,
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1e293b',
  },
  infoArea: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 12,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  infoText: {
    fontSize: 16,
    color: '#334155',
    marginVertical: 4,
    fontWeight: '600',
  },
  brightValue: {
    color: '#0284c7',
    fontWeight: 'bold',
  },
  statusOn: {
    color: '#10b981', // Xanh khi bật
    fontWeight: 'bold',
  },
  statusOff: {
    color: '#ef4444', // Đỏ khi tắt
    fontWeight: 'bold',
  },
  btnRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 6,
  },
  btn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 4,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  btnOn: {
    backgroundColor: '#10b981',
  },
  btnOff: {
    backgroundColor: '#ef4444',
  },
  btnAdjust: {
    backgroundColor: '#3b82f6',
  },
  btnDisabled: {
    backgroundColor: '#94a3b8',
    opacity: 0.5,
    elevation: 0,
    shadowOpacity: 0,
  },
  btnText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  warningText: {
    fontSize: 12,
    color: '#f59e0b',
    textAlign: 'center',
    marginTop: 10,
    fontWeight: '600',
  },
});
