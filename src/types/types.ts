import { NavigatorScreenParams } from '@react-navigation/native';
export type DrawerParamList = {
  Home: undefined;
  Profile: undefined;
  Settings: undefined;
  About: undefined;
  Form: undefined;
};

// Individual screens (these are now part of the drawer)
export type AuthenticatedDrawerParamList = {
  Home: undefined;
  Profile: undefined;
  Settings: undefined;
  About: undefined;
  Form: undefined;
  Attribution: undefined;
  TermsAndConditionsPage: undefined;
  Surveys: undefined;
};
export type RootStackParamList = {
  // Auth flow screens
  Splash: undefined;
  Welcome: undefined;
  Login: undefined;
  Signup: undefined;

  // Main authenticated app (drawer navigator)
  Main: NavigatorScreenParams<AuthenticatedDrawerParamList>;
};

export type Colors = {
  primary: string;
  secondary: string;
  Blue: string;
  Light_Green: string;
  Coral_Red: string;
  Yellow: string;
  Purple: string;
  black: string;
  white: string;
  // Navigation Drawer
  drawerBackground: string;
  drawerContainer: string;

  // Drawer Items
  drawerItemActiveLabel: string;
  drawerItemInactiveLabel: string;
  drawerItemActiveIcon: string;
  drawerItemInactiveIcon: string;

  // Section and Dividers
  drawerSectionLine: string;
  drawerSectionTitle: string;

  // User Info
  drawerUsername: string;
  drawerEmail: string;

  // Backgrounds
  drawerActiveBackground: string;
  drawerInactiveBackground: string;
};
export type CountryDropdownItem = {
  label: string;
  value: string;
  flag: string;
};
