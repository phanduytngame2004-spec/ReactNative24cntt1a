import React from 'react';
import { SafeAreaView, StyleSheet, StatusBar } from 'react-native';
import ParentControl from './src/components/ParentControl';

const App = () => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f1f5f9" />
      {/* Chỉ hiển thị component cha ParentControl */}
      <ParentControl />
    </SafeAreaView>
  );
};

export default App;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f1f5f9',
  },
});
