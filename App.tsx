/**
 * App: Survey Sphere
 * Author: Rizwan Khan
 * Date: 01-06-2025
 *
 * @format
 */

import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React, { useEffect } from 'react';
import { ActivityIndicator, StatusBar, StyleSheet, View } from 'react-native';
import Toast from 'react-native-toast-message';
import { AuthProvider, useAuth } from './src/auth/AuthContext';
import { ModalContextProvider } from './src/components/Modal/ModalContext';
import HomeScreen from './src/screens/HomeScreen';
import LoginScreen from './src/screens/LoginScreen';
import SignupScreen from './src/screens/SignupScreen';
import SplashScreen from './src/screens/SpalshScreen';
import WelcomeScreen from './src/screens/WelcomeScreen';
import { RootStackParamList } from './src/types/types';

const Stack = createNativeStackNavigator<RootStackParamList>();

// Main App Navigator Component
const AppNavigator: React.FC = () => {
  const { user, loading } = useAuth();

  // Show loading screen while checking authentication state
  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#3b82f6" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <ModalContextProvider>
        <StatusBar hidden={true} />
        <Stack.Navigator
          initialRouteName={user ? 'Home' : 'Splash'}
          screenOptions={{ headerShown: false }}
        >
          {user ? (
            // User is authenticated - show main app screens
            <>
              <Stack.Screen name="Home" component={HomeScreen} />
              <Stack.Screen name="Welcome" component={WelcomeScreen} />
              {/* Add other authenticated screens here */}
            </>
          ) : (
            // User is not authenticated - show auth flow screens
            <>
              <Stack.Screen name="Splash" component={SplashScreen} />
              <Stack.Screen name="Welcome" component={WelcomeScreen} />
              <Stack.Screen name="Login" component={LoginScreen} />
              <Stack.Screen name="Signup" component={SignupScreen} />
            </>
          )}
        </Stack.Navigator>
        <Toast />
      </ModalContextProvider>
    </NavigationContainer>
  );
};

// Main App Component
function App(): React.JSX.Element {
  useEffect(() => {
    // Any app-level configurations needs to be Initialize here
  }, []);

  return (
    <AuthProvider>
      <AppNavigator />
    </AuthProvider>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
});

export default App;
