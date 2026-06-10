import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type AuthUser = { id: number; username: string; role: string } | null;

interface AuthContextType {
  user: AuthUser;
  setUser: (user: AuthUser) => void;
  logout: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextType>({
  user: null,
  setUser: () => {},
  logout: async () => {},
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUserState] = useState<AuthUser>(null);

  useEffect(() => {
    AsyncStorage.getItem('loggedInUser').then(data => {
      if (data) setUserState(JSON.parse(data));
    });
  }, []);

  const setUser = (u: AuthUser) => {
    setUserState(u);
    if (u) AsyncStorage.setItem('loggedInUser', JSON.stringify(u));
    else AsyncStorage.removeItem('loggedInUser');
  };

  const logout = async () => {
    await AsyncStorage.removeItem('loggedInUser');
    setUserState(null);
  };

  return (
    <AuthContext.Provider value={{ user, setUser, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
