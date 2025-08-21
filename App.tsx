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
import LottieView from 'lottie-react-native';
import React, { createContext, useEffect, useState } from 'react';
import { StatusBar, StyleSheet, Text, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { PaperProvider } from 'react-native-paper';
import Toast from 'react-native-toast-message';
import { AuthProvider, useAuth } from './src/auth/AuthContext';
import { DrawerContent } from './src/components/Drawer/DrawerContent';
import { ModalContextProvider } from './src/components/Modal/ModalContext';
import { AboutScreen } from './src/screens/AboutScreen';
import AttributionPage from './src/screens/AttributionPage';
import { DisclaimerScreen } from './src/screens/DisclaimerScreen';
import { FormScreen } from './src/screens/FormScreen';
import HomeScreen from './src/screens/HomeScreen';
import LoginScreen from './src/screens/LoginScreen';
import { ProfileScreen } from './src/screens/ProfileScreen';
import { SettingsScreen } from './src/screens/SettingsScreen';
import SignupScreen from './src/screens/SignupScreen';
import SplashScreen from './src/screens/SpalshScreen';
import TermsAndConditionsPage from './src/screens/TermsAndConditionsPage';
import WelcomeScreen from './src/screens/WelcomeScreen';
import { welcomeStyles } from './src/styles/commonStyles';
import { DarkTheme, LightTheme } from './src/styles/Themes';
import { RootStackParamList } from './src/types/types';
import { AppSettings } from './src/utility/AppSettings';
const Stack = createNativeStackNavigator<RootStackParamList>();
const Drawer = createDrawerNavigator();

export const ThemeContext = createContext({
  isDarkTheme: false,
  toggleTheme: () => {},
});
const AuthenticatedNavigator: React.FC = () => {
  return (
    <Drawer.Navigator
      initialRouteName="Home"
      drawerContent={props => <DrawerContent {...props} />}
      screenOptions={{
        headerShown: false,
        drawerStyle: {
          backgroundColor: '#161111ff',
          width: 280,
        },
        headerStyle: {
          backgroundColor: '#3b82f6',
          height: 70,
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
          headerStyle: {
            backgroundColor: '#FF7F50',
            height: 75,
          },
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
        options={{ title: 'About', drawerLabel: 'About' }}
      />
      <Drawer.Screen
        name="Form"
        component={FormScreen}
        options={{ title: 'Form', drawerLabel: 'Form' }}
      />
      <Drawer.Screen
        name="TermsAndConditions"
        component={TermsAndConditionsPage}
        options={{
          title: 'T&C',
          drawerLabel: 'TermsAndConditions',
        }}
      />

      <Drawer.Screen
        name="Attribution"
        component={AttributionPage}
        options={{
          title: 'Attribution',
          drawerLabel: 'Attribution',
        }}
      />
      <Drawer.Screen
        name="Disclaimer"
        component={DisclaimerScreen}
        options={{
          title: 'Disclaimer',
          drawerLabel: 'Disclaimer',
        }}
      />
    </Drawer.Navigator>
  );
};

const AppNavigator: React.FC = () => {
  const { user, loading } = useAuth();
  console.log('AppNavigator ', user);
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
    <NavigationContainer>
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
    </NavigationContainer>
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
    }, 3000); // Show branding splash for 3 seconds
    return () => clearTimeout(timer);
  }, []);

  return (
    <ThemeContext.Provider value={{ isDarkTheme, toggleTheme }}>
      <PaperProvider theme={theme}>
        <GestureHandlerRootView style={styles.gesture}>
          <AuthProvider>
            {showSplash ? <SplashScreen /> : <AppNavigator />}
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
