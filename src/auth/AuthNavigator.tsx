import { createDrawerNavigator } from '@react-navigation/drawer';
import React, { useContext } from 'react';
import { ThemeContext } from '../../App';
import { DrawerContent } from '../components/Drawer/DrawerContent';
import { AboutScreen } from '../screens/AboutScreen';
import AttributionPage from '../screens/AttributionPage';
import { DisclaimerScreen } from '../screens/DisclaimerScreen';
import { FormScreen } from '../screens/FormScreen';
import HomeScreen from '../screens/HomeScreen';
import { ProfileScreen } from '../screens/ProfileScreen';
import { SettingsScreen } from '../screens/SettingsScreen';
import { SurveyScreen } from '../screens/SurveyScreen';
import TermsAndConditionsPage from '../screens/TermsAndConditionsPage';

const Drawer = createDrawerNavigator();

export const AuthenticatedNavigator: React.FC = () => {
  const { isDarkTheme } = useContext(ThemeContext);

  return (
    <Drawer.Navigator
      initialRouteName="Home"
      drawerContent={props => <DrawerContent {...props} />}
      screenOptions={{
        headerShown: false,
        drawerStyle: {
          backgroundColor: isDarkTheme ? '#1E1E1E' : '#FFFFFF',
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
        options={{ title: 'Profile' }}
      />
      <Drawer.Screen
        name="Settings"
        component={SettingsScreen}
        options={{ title: 'Settings' }}
      />
      <Drawer.Screen
        name="About"
        component={AboutScreen}
        options={{ title: 'About' }}
      />
      <Drawer.Screen
        name="Form"
        component={FormScreen}
        options={{ title: 'Form' }}
      />
      <Drawer.Screen
        name="Surveys"
        component={SurveyScreen}
        options={{ title: 'Surveys' }}
      />
      <Drawer.Screen
        name="TermsAndConditions"
        component={TermsAndConditionsPage}
        options={{ title: 'T&C' }}
      />
      <Drawer.Screen
        name="Attribution"
        component={AttributionPage}
        options={{ title: 'Attribution' }}
      />
      <Drawer.Screen
        name="Disclaimer"
        component={DisclaimerScreen}
        options={{ title: 'Disclaimer' }}
      />
    </Drawer.Navigator>
  );
};
