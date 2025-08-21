import { createDrawerNavigator, DrawerContent } from '@react-navigation/drawer';
import { AboutScreen } from '../screens/AboutScreen';
import AttributionPage from '../screens/AttributionPage';
import { DisclaimerScreen } from '../screens/DisclaimerScreen';
import { FormScreen } from '../screens/FormScreen';
import HomeScreen from '../screens/HomeScreen';
import { ProfileScreen } from '../screens/ProfileScreen';
import { SettingsScreen } from '../screens/SettingsScreen';
import TermsAndConditionsPage from '../screens/TermsAndConditionsPage';
const Drawer = createDrawerNavigator();
export const AuthenticatedNavigator: React.FC = () => {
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
