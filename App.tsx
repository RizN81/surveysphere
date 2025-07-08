/**
 * App: Survey Sphere
 * Author: Rizwan Khan
 * Date: 01-06-2025
 *
 * @format
 */

import { createDrawerNavigator } from '@react-navigation/drawer';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React, { useEffect } from 'react';
import { ActivityIndicator, StatusBar, StyleSheet, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import Toast from 'react-native-toast-message';
import { AuthProvider, useAuth } from './src/auth/AuthContext';
import { DrawerContent } from './src/components/Drawer/DrawerContent';
import { ModalContextProvider } from './src/components/Modal/ModalContext';
import { AboutScreen } from './src/screens/AboutScreen';
import { FormScreen } from './src/screens/FormScreen';
import HomeScreen from './src/screens/HomeScreen';
import LoginScreen from './src/screens/LoginScreen';
import { ProfileScreen } from './src/screens/ProfileScreen';
import { SettingsScreen } from './src/screens/SettingsScreen';
import SignupScreen from './src/screens/SignupScreen';
import SplashScreen from './src/screens/SpalshScreen';
import WelcomeScreen from './src/screens/WelcomeScreen';
import { RootStackParamList } from './src/types/types';

const Stack = createNativeStackNavigator<RootStackParamList>();
const Drawer = createDrawerNavigator();

const AuthenticatedNavigator: React.FC = () => {
  return (
    <Drawer.Navigator
      drawerContent={props => <DrawerContent {...props} />}
      screenOptions={{
        headerShown: true,
        drawerStyle: {
          backgroundColor: '#ffffff',
          width: 280,
        },
        headerStyle: {
          backgroundColor: '#3b82f6',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Drawer.Screen
        name="Home"
        component={HomeScreen}
        options={{
          title: 'Survey Sphere',
          drawerLabel: 'Home',
        }}
      />
      <Drawer.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          title: 'Profile',
          drawerLabel: 'Profile',
        }}
      />
      <Drawer.Screen
        name="Settings"
        component={SettingsScreen}
        options={{
          title: 'Settings',
          drawerLabel: 'Settings',
        }}
      />
      <Drawer.Screen
        name="About"
        component={AboutScreen}
        options={{
          title: 'About',
          drawerLabel: 'About',
        }}
      />
      <Drawer.Screen
        name="Form"
        component={FormScreen}
        options={{
          title: 'Form',
          drawerLabel: 'Form',
        }}
      />
    </Drawer.Navigator>
  );
};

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
          key={user ? 'authenticated' : 'unauthenticated'}
          initialRouteName={user ? 'Main' : 'Splash'}
          screenOptions={{ headerShown: false }}
        >
          {user ? (
            // User is authenticated - show main app screens
            <>
              <Stack.Screen name="Main" component={AuthenticatedNavigator} />
              {/* <Stack.Screen name="Home" component={HomeScreen} />
              <Stack.Screen name="About" component={AboutScreen} />
              <Stack.Screen name="Profile" component={ProfileScreen} />
              <Stack.Screen name="Settings" component={SettingsScreen} />
              <Stack.Screen name="Form" component={FormScreen} /> */}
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
    <GestureHandlerRootView style={styles.gesture}>
      <AuthProvider>
        <AppNavigator />
      </AuthProvider>
    </GestureHandlerRootView>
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
