import React from 'react';
import { SafeAreaView, StyleSheet, StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { AuthProvider, useAuth } from './src/context/AuthContext';
import AppTabs from './src/components/AppTabs';
import AdminAppTabs from './src/components/AdminAppTabs';

// Chọn navigator phù hợp theo role
const RootNavigator = () => {
  const { user } = useAuth();
  if (user?.role === 'admin') {
    return <AdminAppTabs />;
  }
  return <AppTabs />;
};

const App = () => {
  return (
    <AuthProvider>
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor="#f1f5f9" />
        <NavigationContainer>
          <RootNavigator />
        </NavigationContainer>
      </SafeAreaView>
    </AuthProvider>
  );
};

export default App;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f1f5f9',
  },
});
