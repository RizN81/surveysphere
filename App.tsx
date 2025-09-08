/**
 * App: Survey Sphere
 * Author: Rizwan Khan
 * Date: 01-06-2025
 *
 * @format
 */
globalThis.RNFB_SILENCE_MODULAR_DEPRECATION_WARNINGS = true;

import auth, { onAuthStateChanged } from '@react-native-firebase/auth';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React, { createContext, useEffect, useState } from 'react';
import { StatusBar, StyleSheet } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { PaperProvider } from 'react-native-paper';
import { Toast } from 'react-native-toast-message/lib/src/Toast';
import { AuthProvider, useAuth } from './src/auth/AuthContext';
import { AuthenticatedNavigator } from './src/auth/AuthNavigator';
import { ModalContextProvider } from './src/components/Modal/ModalContext';
import LoginScreen from './src/screens/LoginScreen';
import SignupScreen from './src/screens/SignupScreen';
import SplashScreen from './src/screens/SpalshScreen';
import WelcomeScreen from './src/screens/WelcomeScreen';
import { DarkTheme, LightTheme } from './src/styles/Themes';
import { RootStackParamList } from './src/types/types';
import { AppSettings } from './src/utility/AppSettings';
import CountryUtils from './src/utility/CountryUtils';
const Stack = createNativeStackNavigator<RootStackParamList>();

export const ThemeContext = createContext({
  isDarkTheme: false,
  toggleTheme: () => {},
});

const AppNavigator: React.FC = () => {
  const { user, loading } = useAuth();
  if (loading) {
    return <SplashScreen />;
  }

  return (
    <ModalContextProvider>
      <StatusBar hidden={true} />
      <Stack.Navigator
        key={user ? 'authenticated' : 'unauthenticated'}
        initialRouteName={user ? 'Main' : 'Welcome'}
        screenOptions={{ headerShown: false }}
      >
        {user ? (
          <Stack.Screen name="Main" component={AuthenticatedNavigator} />
        ) : (
          <>
            <Stack.Screen name="Welcome" component={WelcomeScreen} />
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="Signup" component={SignupScreen} />
          </>
        )}
      </Stack.Navigator>
      <Toast />
    </ModalContextProvider>
  );
};

function App(): React.JSX.Element {
  const [isDarkTheme, setIsDarkTheme] = useState(false);
  const toggleTheme = () => {
    setIsDarkTheme(!isDarkTheme);
    AppSettings.setThemeMode(isDarkTheme ? 'light' : 'dark');
  };

  const theme = isDarkTheme ? DarkTheme : LightTheme;

  useEffect(() => {
    //load all countries and state on startup
    CountryUtils.loadCountries();
    AppSettings.getThemeMode().then(saved => {
      if (saved === 'dark') setIsDarkTheme(true);
      if (saved === 'light') setIsDarkTheme(false);
    });

    const unsubscribe = onAuthStateChanged(auth(), user => {
      console.log(
        'App.tsx 🔥 [DEBUG] Firebase restored user:',
        user ? user.email : 'null',
      );
    });
    return unsubscribe;
  }, []);

  return (
    <ThemeContext.Provider value={{ isDarkTheme, toggleTheme }}>
      <PaperProvider theme={theme}>
        <GestureHandlerRootView style={styles.gesture}>
          <AuthProvider>
            <NavigationContainer>
              <AppNavigator />
            </NavigationContainer>
          </AuthProvider>
        </GestureHandlerRootView>
      </PaperProvider>
    </ThemeContext.Provider>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  gesture: {
    flex: 1,
  },
});

export default App;
