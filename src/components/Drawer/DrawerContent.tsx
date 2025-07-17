import {
  DrawerContentComponentProps,
  DrawerContentScrollView,
  DrawerItem,
} from '@react-navigation/drawer';
import React, { useContext, useEffect, useState } from 'react';
import { StyleSheet, Switch, View } from 'react-native';
import { Avatar, Drawer, Text, TouchableRipple } from 'react-native-paper';
import { ThemeContext } from '../../../App';
import { User } from '../../common/interfaces/User';
import { COLORS } from '../../styles/Themes';
import { UserProfile } from '../../utility/UserProfile';
import {
  AboutIcon,
  AttributionIcon,
  DisclaimerIcon,
  HomeIcon,
  ProfileIcon,
  SettingsIcon,
  SignOutIcon,
  SupportIcon,
  TermsAndCondtionIcon,
} from './DrawerIcons';

export const DrawerContent = (props: DrawerContentComponentProps) => {
  const { isDarkTheme, toggleTheme } = useContext(ThemeContext);
  const colorScheme = isDarkTheme ? 'dark' : 'light';
  const colors = COLORS[colorScheme ?? 'dark'];
  console.log('colors ', colors.primary, 'theme ', colorScheme);
  const [user, setUser] = useState<User | null>(null);
  useEffect(() => {
    const getUserDetails = async () => {
      setUser(await UserProfile.getUser());
    };
    getUserDetails();
  }, []);

  return (
    <View style={[{ backgroundColor: colors.secondary }, styles.drawerContent]}>
      el
      <DrawerContentScrollView {...props}>
        <View style={styles.drawerContent}>
          {/* User Profile Section */}
          <View style={styles.userInfoSection}>
            <View style={styles.drawerView}>
              <Avatar.Image
                source={{
                  uri: user?.photoURL,
                }}
                size={50}
              />
              <View style={styles.drawerViewSec}>
                <Text variant="titleLarge" style={styles.title}>
                  {user?.displayName ?? user?.name ?? ''}
                </Text>
                <Text variant="bodySmall" style={styles.caption}>
                  {user?.email}
                </Text>
              </View>
            </View>
          </View>

          {/* Navigation Items */}
          <Drawer.Section style={styles.drawerSection}>
            <DrawerItem
              icon={HomeIcon}
              label="Home"
              labelStyle={{ color: colors.primary }}
              onPress={() => props.navigation.navigate('Home')}
            />
            <DrawerItem
              icon={ProfileIcon}
              label="Profile"
              onPress={() => props.navigation.navigate('Profile')}
            />

            <DrawerItem
              icon={SettingsIcon}
              label="Settings"
              onPress={() => props.navigation.navigate('Settings')}
            />
            <DrawerItem
              icon={SupportIcon}
              label="Support"
              onPress={() => props.navigation.navigate('Support')}
            />
          </Drawer.Section>
          {/* About Section */}
          <Drawer.Section title="About">
            <DrawerItem
              icon={TermsAndCondtionIcon}
              label="Terms And Conditions"
              onPress={() => props.navigation.navigate('TermsAndCondtion')}
            />
            <DrawerItem
              icon={DisclaimerIcon}
              label="Disclaimer"
              onPress={() => props.navigation.navigate('Disclaimer')}
            />
            <DrawerItem
              icon={AttributionIcon}
              label="Attribution"
              onPress={() => props.navigation.navigate('Attribution')}
            />
            <DrawerItem
              icon={AboutIcon}
              label="About"
              onPress={() => props.navigation.navigate('About')}
            />
          </Drawer.Section>

          {/* Preferences Section */}
          <Drawer.Section title="Preferences">
            <TouchableRipple onPress={toggleTheme}>
              <View style={styles.preference}>
                <Text>Dark Theme</Text>
                <View pointerEvents="none">
                  <Switch value={isDarkTheme} />
                </View>
              </View>
            </TouchableRipple>
          </Drawer.Section>
        </View>
      </DrawerContentScrollView>
      {/* Sign Out Section */}
      <Drawer.Section style={styles.bottomDrawerSection}>
        <DrawerItem
          icon={SignOutIcon}
          label="Sign Out"
          onPress={() => {
            console.log('Sign out pressed');
          }}
        />
      </Drawer.Section>
    </View>
  );
};
const styles = StyleSheet.create({
  drawerContent: {
    flex: 1,
  },
  drawerView: { flexDirection: 'row', marginTop: 15 },
  drawerViewSec: { marginLeft: 15, flexDirection: 'column' },
  userInfoSection: {
    paddingLeft: 20,
  },
  title: {
    fontSize: 16,
    marginTop: 3,
    fontWeight: 'bold',
  },
  caption: {
    fontSize: 14,
    lineHeight: 14,
  },
  row: {
    marginTop: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  section: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 15,
  },
  paragraph: {
    fontWeight: 'bold',
    marginRight: 3,
  },
  drawerSection: {
    marginTop: 15,
  },
  bottomDrawerSection: {
    marginBottom: 15,
    borderTopColor: '#f4f4f4',
    borderTopWidth: 1,
  },
  preference: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  screen: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  screenText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
});
