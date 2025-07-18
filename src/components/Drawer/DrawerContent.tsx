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
  const [user, setUser] = useState<User | null>(null);
  useEffect(() => {
    const getUserDetails = async () => {
      setUser(await UserProfile.getUser());
    };
    getUserDetails();
  }, []);

  return (
    <View
      style={[
        { backgroundColor: colors.drawerBackground },
        styles.drawerContent,
      ]}
    >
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
              activeBackgroundColor={colors.drawerActiveBackground}
              inactiveBackgroundColor={colors.drawerInactiveBackground}
              icon={({ size }) => (
                <HomeIcon color={colors.drawerItemActiveIcon} size={size} />
              )}
              label="Home"
              labelStyle={{ color: colors.drawerItemActiveLabel }}
              onPress={() => props.navigation.navigate('Home')}
            />
            <DrawerItem
              activeBackgroundColor={colors.drawerActiveBackground}
              icon={({ size }) => (
                <ProfileIcon color={colors.drawerItemActiveIcon} size={size} />
              )}
              label="Profile"
              labelStyle={{ color: colors.drawerItemActiveLabel }}
              onPress={() => props.navigation.navigate('Profile')}
            />

            <DrawerItem
              icon={({ size }) => (
                <SettingsIcon color={colors.drawerItemActiveIcon} size={size} />
              )}
              label="Settings"
              labelStyle={{ color: colors.drawerItemActiveLabel }}
              onPress={() => props.navigation.navigate('Settings')}
            />
            <DrawerItem
              activeBackgroundColor={colors.drawerActiveBackground}
              icon={({ size }) => (
                <SupportIcon color={colors.drawerItemActiveIcon} size={size} />
              )}
              label="Support"
              labelStyle={{ color: colors.drawerItemActiveLabel }}
              onPress={() => props.navigation.navigate('Support')}
            />
          </Drawer.Section>
          {/* About Section */}
          <Drawer.Section title="About">
            activeBackgroundColor={colors.drawerActiveBackground}
            <DrawerItem
              icon={({ size }) => (
                <TermsAndCondtionIcon
                  color={colors.drawerItemActiveIcon}
                  size={size}
                />
              )}
              label="Terms And Conditions"
              labelStyle={{ color: colors.drawerItemActiveLabel }}
              onPress={() => props.navigation.navigate('TermsAndConditions')}
            />
            <DrawerItem
              activeBackgroundColor={colors.drawerActiveBackground}
              icon={({ size }) => (
                <DisclaimerIcon
                  color={colors.drawerItemActiveIcon}
                  size={size}
                />
              )}
              label="Disclaimer"
              labelStyle={{ color: colors.drawerItemActiveLabel }}
              onPress={() => props.navigation.navigate('Disclaimer')}
            />
            <DrawerItem
              activeBackgroundColor={colors.drawerActiveBackground}
              icon={({ size }) => (
                <AttributionIcon
                  color={colors.drawerItemActiveIcon}
                  size={size}
                />
              )}
              label="Attribution"
              labelStyle={{ color: colors.drawerItemActiveLabel }}
              onPress={() => props.navigation.navigate('Attribution')}
            />
            <DrawerItem
              icon={({ size }) => (
                <AboutIcon color={colors.drawerItemActiveIcon} size={size} />
              )}
              label="About"
              labelStyle={{ color: colors.drawerItemActiveLabel }}
              onPress={() => props.navigation.navigate('About')}
            />
          </Drawer.Section>

          {/* Preferences Section */}
          <Drawer.Section title="Preferences">
            <TouchableRipple onPress={toggleTheme}>
              <View style={styles.preference}>
                <Text style={{ color: colors.drawerItemActiveLabel }}>
                  {isDarkTheme ? 'Dark Theme' : 'Light Theme '}
                </Text>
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
          icon={({ size }) => (
            <SignOutIcon color={colors.drawerItemActiveIcon} size={size} />
          )}
          label="Sign Out"
          labelStyle={{ color: colors.drawerItemActiveLabel }}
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
    // paddingVertical: 10,
    marginHorizontal: 10,
    paddingHorizontal: 20,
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
