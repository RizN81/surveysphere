import firestore, { collection, doc } from '@react-native-firebase/firestore';
import React, { useEffect, useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

import { getApp } from '@react-native-firebase/app';
import { responsiveScreenWidth } from 'react-native-responsive-dimensions';
import CustomHeader from '../components/Header/CustomHeader';
import ToastService from '../components/Toast/ToastService';
import { UserService } from '../services/User.service';
import PatternBackground from '../styles/PatternBackground';
import { ProfilePatterStyle } from '../styles/PatternsStyles';
import { HomeProps } from '../types/Props';
import { UserProfile } from '../utility/UserProfile';

export const ProfileScreen = ({ navigation }: HomeProps) => {
  const db = firestore();
  const uid = getApp().auth().currentUser?.uid;
  console.log('Firestore app name:', firestore().app.name);
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState({
    uid: uid,
    name: '',
    displayName: '',
    email: '',
    address: '',
    country: '',
    state: '',
    city: '',
    pincode: '',
    phone: '',
    isProfileVisible: true,
  });

  useEffect(() => {
    const fetchProfile = async () => {
      // Get the actual Firebase user directly
      const firebaseUser = getApp().auth().currentUser;
      const uid = firebaseUser?.uid;

      console.log('Firebase User:', firebaseUser);
      console.log('Custom User from context:', getApp().auth().currentUser);
      console.log('UID:', uid);
      console.log('Is Firebase authenticated?', !!firebaseUser);

      if (!uid || !firebaseUser) {
        console.log('No Firebase user found');
        setLoading(false);
        return;
      }

      try {
        const docRef = await doc(collection(db, 'users'), uid).get();
        if (docRef.exists()) {
          setProfile(prev => ({ ...prev, ...docRef.data() }));
        } else {
          console.log('Document does not exist');
        }
      } catch (err) {
        console.error('Error fetching profile:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [getApp().auth().currentUser]); // Keep dependency on context user for re-runs

  const handleChange = (key: keyof typeof profile, value: string | boolean) => {
    setProfile(prev => ({ ...prev, [key]: value }));
  };

  const handleSave = async () => {
    if (!uid) return;
    try {
      await UserService.updateUserProfile(profile);
      await UserProfile.saveUser(profile);
      ToastService.success('Success', 'Profile Updated');
      navigation.navigate('Home');
    } catch (err) {
      console.error('Update failed:', err);
      ToastService.error('Opps', 'Update failed');
    }
  };

  if (loading) return <Text style={{ margin: 20 }}>Loading...</Text>;
  const fieldIconMap: Record<string, string> = {
    name: 'person',
    email: 'email',
    phone: 'phone',
    address: 'home',
    city: 'location-city',
    state: 'map',
    country: 'public',
    pincode: 'pin-drop',
  };
  return (
    <>
      <CustomHeader
        title="Profile"
        style={{ backgroundColor: ProfilePatterStyle.backgroundColor }}
        onProfilePress={() => {}}
      />
      <SafeAreaView style={styles.safeArea}>
        <PatternBackground
          backgroundColor={ProfilePatterStyle.backgroundColor}
          patternColor={ProfilePatterStyle.patternColor}
          patternType={ProfilePatterStyle.patternType}
          patternOpacity={ProfilePatterStyle.patternOpacity}
          patternSize={ProfilePatterStyle.patternSize}
          randomSizes={ProfilePatterStyle.randomSizes}
          style={styles.backgroundContainer}
        >
          <ScrollView contentContainerStyle={styles.scrollView}>
            {Object.entries(fieldIconMap).map(([key, icon]) => (
              <View key={key} style={styles.inputContainer}>
                <Text style={styles.label}>
                  {key.replace(/^\w/, c => c.toUpperCase())}
                </Text>
                <View style={styles.inputWrapper}>
                  <Icon
                    name={icon}
                    size={20}
                    color="#444"
                    style={styles.icon}
                  />
                  <TextInput
                    style={styles.input}
                    value={String(profile[key as keyof typeof profile] || '')}
                    onChangeText={val =>
                      handleChange(key as keyof typeof profile, val)
                    }
                    placeholder={key}
                    editable={key !== 'email'}
                    placeholderTextColor="#444"
                  />
                </View>
              </View>
            ))}

            <View style={styles.switchRow}>
              <Text style={styles.label}>Show Profile Publicly</Text>
              <Switch
                value={profile.isProfileVisible}
                onValueChange={val => handleChange('isProfileVisible', val)}
              />
            </View>
          </ScrollView>
          <View style={styles.buttonView}>
            <TouchableOpacity onPress={handleSave} style={styles.button}>
              <Icon
                name="save"
                size={20}
                color="#ffffff"
                style={{ marginRight: 8 }}
              />
              <Text style={styles.buttonText}>Save Profile</Text>
            </TouchableOpacity>
          </View>
        </PatternBackground>
      </SafeAreaView>
    </>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  backgroundContainer: {
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: '#F5F6FA',
  },
  scrollView: {
    padding: 20,
  },
  heading: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 24,
    textAlign: 'center',
    color: '#333',
  },
  inputContainer: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    color: '#444',
    marginBottom: 6,
    marginLeft: 4,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderColor: '#ddd',
    borderWidth: 1,
    borderRadius: 18,
    paddingHorizontal: 8,
    height: 45,
  },
  icon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#000',
  },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 20,
  },
  buttonView: {
    padding: 20,
    marginVertical: 5,
    alignItems: 'flex-end',
  },
  button: {
    width: responsiveScreenWidth(50),
    flexDirection: 'row',
    backgroundColor: '#444',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
    shadowColor: '#444',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.5,
    shadowRadius: 12,
    elevation: 4,
  },
  buttonText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: '600',
  },
  loadingText: {
    marginTop: 40,
    textAlign: 'center',
    fontSize: 16,
  },
});
