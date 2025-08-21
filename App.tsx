/**
 * App: Survey Sphere
 * Author: Rizwan Khan
 * Date: 01-06-2025
 *
 * @format
 */

import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LottieView from 'lottie-react-native';
import React, { createContext, useEffect, useState } from 'react';
import { StatusBar, StyleSheet, Text, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { PaperProvider } from 'react-native-paper';
import Toast from 'react-native-toast-message';
import { AuthProvider, useAuth } from './src/auth/AuthContext';
import { AuthenticatedNavigator } from './src/auth/AuthNavigator';
import { ModalContextProvider } from './src/components/Modal/ModalContext';
import LoginScreen from './src/screens/LoginScreen';
import SignupScreen from './src/screens/SignupScreen';
import SplashScreen from './src/screens/SpalshScreen';
import WelcomeScreen from './src/screens/WelcomeScreen';
import { welcomeStyles } from './src/styles/commonStyles';
import { DarkTheme, LightTheme } from './src/styles/Themes';
import { RootStackParamList } from './src/types/types';
import { AppSettings } from './src/utility/AppSettings';
const Stack = createNativeStackNavigator<RootStackParamList>();

export const ThemeContext = createContext({
  isDarkTheme: false,
  toggleTheme: () => {},
});

const AppNavigator: React.FC = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <LottieView
          source={require('./assets/GradientAnimation.json')}
          autoPlay
          loop
          style={welcomeStyles.animation}
        />
        <Text style={welcomeStyles.text}>Loading user session...</Text>
      </View>
    );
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
  const [showSplash, setShowSplash] = useState(true);
  const [isDarkTheme, setIsDarkTheme] = useState(false);

  const toggleTheme = () => {
    setIsDarkTheme(!isDarkTheme);
    AppSettings.setThemeMode(isDarkTheme ? 'light' : 'dark');
  };

  const theme = isDarkTheme ? DarkTheme : LightTheme;

  useEffect(() => {
    AppSettings.getThemeMode().then(saved => {
      if (saved === 'dark') setIsDarkTheme(true);
      if (saved === 'light') setIsDarkTheme(false);
    });
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <ThemeContext.Provider value={{ isDarkTheme, toggleTheme }}>
      <PaperProvider theme={theme}>
        <GestureHandlerRootView style={styles.gesture}>
          <AuthProvider>
            <NavigationContainer>
              {showSplash ? <SplashScreen /> : <AppNavigator />}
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
