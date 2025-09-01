import {
  DrawerContentComponentProps,
  DrawerContentScrollView,
  DrawerItem,
} from '@react-navigation/drawer';
import React, { useContext, useEffect, useState } from 'react';
import { StyleSheet, Switch, View } from 'react-native';
import { Drawer, Text, TouchableRipple } from 'react-native-paper';
import { ThemeContext } from '../../../App';
import { useAuth } from '../../auth/AuthContext';
import { User } from '../../common/interfaces/User';
import { COLORS } from '../../styles/Themes';
import { UserProfile } from '../../utility/UserProfile';
import UserAvatar from '../Avatar/UserAvatar';
import {
  AboutIcon,
  AttributionIcon,
  DisclaimerIcon,
  HomeIcon,
  ProfileIcon,
  SettingsIcon,
  SignOutIcon,
  SurveyIcon,
  TermsAndCondtionIcon,
} from './DrawerIcons';

export const DrawerContent = (props: DrawerContentComponentProps) => {
  const { isDarkTheme, toggleTheme } = useContext(ThemeContext);
  const { signOut } = useAuth();

  const colorScheme = isDarkTheme ? 'dark' : 'light';
  const colors = COLORS[colorScheme];
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const getUserDetails = async () => {
      setUser(await UserProfile.getUser());
    };
    getUserDetails();
  }, []);

  const signOutUser = async () => {
    await signOut();
  };

  return (
    <DrawerContentScrollView {...props} contentContainerStyle={{ flexGrow: 1 }}>
      <View style={{ flex: 1, justifyContent: 'space-between' }}>
        <View>
          {/* User Info */}
          <View style={styles.userInfoSection}>
            <View style={styles.drawerView}>
              {/* <Avatar.Image source={{ uri: user?.photoURL }} size={50} /> */}
              <UserAvatar
                username={user?.displayName ?? user?.name ?? ''}
                size={50}
                style="gradient"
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
              icon={({ size }) => (
                <HomeIcon color={colors.drawerItemActiveIcon} size={size} />
              )}
              label="Home"
              labelStyle={{ color: colors.drawerItemActiveLabel }}
              onPress={() => props.navigation.navigate('Home')}
            />
            <DrawerItem
              icon={({ size }) => (
                <ProfileIcon color={colors.drawerItemActiveIcon} size={size} />
              )}
              label="Profile"
              labelStyle={{ color: colors.drawerItemActiveLabel }}
              onPress={() => props.navigation.navigate('Profile')}
            />
            <DrawerItem
              icon={({ size }) => (
                <SurveyIcon color={colors.drawerItemActiveIcon} size={size} />
              )}
              label="Surveys"
              labelStyle={{ color: colors.drawerItemActiveLabel }}
              onPress={() => props.navigation.navigate('Surveys')}
            />
            <DrawerItem
              icon={({ size }) => (
                <SettingsIcon color={colors.drawerItemActiveIcon} size={size} />
              )}
              label="Settings"
              labelStyle={{ color: colors.drawerItemActiveLabel }}
              onPress={() => props.navigation.navigate('Settings')}
            />
          </Drawer.Section>

          {/* About Section */}
          <Drawer.Section title="About">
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

          {/* Preferences */}
          <Drawer.Section title="Preferences">
            <TouchableRipple onPress={toggleTheme}>
              <View style={styles.preference}>
                <Text style={{ color: colors.drawerItemActiveLabel }}>
                  {isDarkTheme ? 'Dark Theme' : 'Light Theme'}
                </Text>
                <View pointerEvents="none">
                  <Switch value={isDarkTheme} />
                </View>
              </View>
            </TouchableRipple>
          </Drawer.Section>
        </View>

        {/* Sign Out Section */}
        <Drawer.Section style={styles.bottomDrawerSection}>
          <DrawerItem
            icon={({ size }) => (
              <SignOutIcon color={colors.drawerItemActiveIcon} size={size} />
            )}
            label="Sign Out"
            labelStyle={{ color: colors.drawerItemActiveLabel }}
            onPress={signOutUser}
          />
        </Drawer.Section>
      </View>
    </DrawerContentScrollView>
  );
};

const styles = StyleSheet.create({
  drawerContent: { flex: 1 },
  drawerView: { flexDirection: 'row', marginTop: 15 },
  drawerViewSec: { marginLeft: 15, flexDirection: 'column' },
  userInfoSection: { paddingLeft: 20, marginBottom: 15 },
  title: { fontSize: 16, marginTop: 3, fontWeight: 'bold' },
  caption: { fontSize: 14, lineHeight: 14 },
  drawerSection: { marginTop: 15 },
  bottomDrawerSection: { borderTopWidth: 0, marginLeft: 15, marginBottom: 15 },
  preference: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 10,
    paddingHorizontal: 20,
  },
});
