// export type RootStackParamList = {
//   Home: undefined;
//   Login: undefined;
//   Signup: undefined;
//   Welcome: undefined;
//   Form: undefined;
//   Settings: undefined;
//   About: undefined;
//   Splash: undefined;
//   Profile: undefined;
//   Attribution: undefined;
//   TermsAndConditionsPage: undefined;
// };
export type RootStackParamList = {
  // Auth flow screens
  Splash: undefined;
  Welcome: undefined;
  Login: undefined;
  Signup: undefined;

  // Main authenticated app (drawer navigator)
  Main: undefined;

  // Individual screens (these are now part of the drawer)
  Home: undefined;
  Profile: undefined;
  Settings: undefined;
  About: undefined;
  Form: undefined;
  Attribution: undefined;
  TermsAndConditionsPage: undefined;
};
export type DrawerParamList = {
  Home: undefined;
  Profile: undefined;
  Settings: undefined;
  About: undefined;
  Form: undefined;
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
