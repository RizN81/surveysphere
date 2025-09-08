import auth from '@react-native-firebase/auth';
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

import { Picker } from '@react-native-picker/picker';
import { ICity, ICountry, IState } from 'country-state-city';
import { responsiveScreenWidth } from 'react-native-responsive-dimensions';
import { User } from '../common/interfaces/User';
import CustomHeader from '../components/Header/CustomHeader';
import ToastService from '../components/Toast/ToastService';
import { UserService } from '../services/User.service';
import PatternBackground from '../styles/PatternBackground';
import { ProfilePatterStyle } from '../styles/PatternsStyles';
import { HomeProps } from '../types/Props';
import CountryUtils from '../utility/CountryUtils';
import { UserProfile } from '../utility/UserProfile';

export const ProfileScreen = ({ navigation }: HomeProps) => {
  const uid = auth().currentUser?.uid;
  console.log('Profile Screen UserID ', uid);
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState<User>({
    uid: uid,
    name: '',
    displayName: '',
    email: '',
    address: '',
    country: '',
    state: '',
    city: '',
    pincode: '',
    phoneNumber: '',
    isProfileVisible: true,
  });
  const [countries, setCountries] = useState<ICountry[]>([]);
  const [states, setStates] = useState<IState[]>([]);
  const [cities, setCities] = useState<ICity[]>([]);
  useEffect(() => {
    const fetchProfile = async () => {
      console.log('User is signed in:', uid);
      const user = await UserProfile.getUser();
      if (user) {
        setProfile(user);
      }
      setLoading(false);
    };
    fetchProfile();
    const unsubscribe = auth().onAuthStateChanged(async firebaseUser => {
      if (firebaseUser) {
        // User is signed in, fetch profile
        const uid = firebaseUser.uid;
        console.log('User is signed in:', uid);
        const user = await UserService.getOrCreateUser(firebaseUser);
        setProfile(user);
      } else {
        console.log('No user found, setting null');
      }

      setLoading(false);
    });
    initPicker();
    return () => unsubscribe();
  }, []);

  const initPicker = () => {
    setCountries(CountryUtils.getAllCountries());
    if (profile.country) {
      setStates(CountryUtils.getStatesByCountry(profile.country));
    } else {
      setStates([]);
    }
    // Reset dependent fields when country changes
    handleChange('state', '' as any);
    handleChange('city', '' as any);

    if (profile.country && profile.state) {
      setCities(CountryUtils.getCitiesOfState(profile.country, profile.state));
    } else {
      setCities([]);
    }
    // Reset city when state changes
    handleChange('city', '' as any);
  };

  const handleChange = (key: keyof typeof profile, value: string | boolean) => {
    setProfile(prev => ({ ...prev, [key]: value }));
  };
  const handlePickerChange = (key: string, isoCode: string) => {
    switch (key) {
      case 'country':
        //loads all the states
        profile.country = isoCode;
        CountryUtils.loadStatesForCountry(isoCode);
        const state = CountryUtils.getStatesByCountry(isoCode);
        console.log('Selected Country ', isoCode, ' State list ', state);
        setStates(state);
        break;
      case 'state':
        //loads all the cities
        profile.state = isoCode;
        const cities = CountryUtils.getCitiesOfState(
          profile.country ?? '',
          isoCode,
        );
        setCities(cities);
        console.log('Selected Satate ', isoCode, ' cities list ', cities);
        break;
      case 'city':
        console.log('Selected City ', isoCode);
        profile.city = isoCode;
        break;
    }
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

  const renderField = (key: string, icon: string) => {
    if (key === 'country') {
      return (
        <View style={styles.inputWrapper}>
          <Icon name={icon} size={20} color="#444" style={styles.icon} />
          <Picker
            mode="dialog"
            selectedValue={profile.country || ''}
            onValueChange={(val: string) => handlePickerChange(key, val)}
            style={styles.picker}
          >
            <Picker.Item label="Select country..." value="" />
            {countries.map(c => (
              <Picker.Item key={c.isoCode} label={c.name} value={c.isoCode} />
            ))}
          </Picker>
        </View>
      );
    }

    if (key === 'state') {
      const disabled = !profile.country;
      return (
        <View style={styles.inputWrapper}>
          <Icon name={icon} size={20} color="#444" style={styles.icon} />
          <Picker
            mode="dialog"
            enabled={!disabled}
            selectedValue={profile.state || ''}
            onValueChange={(val: string) => handlePickerChange(key, val)}
            style={[styles.picker, disabled && { color: '#999' }]}
          >
            <Picker.Item
              label={disabled ? 'Select a country first' : 'Select state...'}
              value=""
            />
            {states.map(s => (
              <Picker.Item
                key={`${s.countryCode}-${s.isoCode}`}
                label={s.name}
                value={s.isoCode}
              />
            ))}
          </Picker>
        </View>
      );
    }

    if (key === 'city') {
      const disabled = !profile.state || !profile.country;
      return (
        <View style={styles.inputWrapper}>
          <Icon name={icon} size={20} color="#444" style={styles.icon} />
          <Picker
            enabled={!disabled}
            selectedValue={profile.city || ''}
            onValueChange={(val: string) => handlePickerChange(key, val)}
            style={[styles.picker, disabled && { color: '#999' }]}
          >
            <Picker.Item
              label={disabled ? 'Select a state first' : 'Select city...'}
              value=""
            />
            {cities.map(ct => (
              <Picker.Item
                key={`${ct.countryCode}-${ct.stateCode}-${ct.name}`}
                label={ct.name}
                value={ct.name}
              />
            ))}
          </Picker>
        </View>
      );
    }

    // Default TextInput for all other fields
    return (
      <View style={styles.inputWrapper}>
        <Icon name={icon} size={20} color="#444" style={styles.icon} />
        <TextInput
          style={styles.input}
          value={String(profile[key as keyof typeof profile] || '')}
          onChangeText={val =>
            handleChange(key as keyof typeof profile, val.trim() as any)
          }
          placeholder={key}
          editable={key !== 'email'}
          placeholderTextColor="#444"
        />
      </View>
    );
  };
  if (loading) return <Text style={{ margin: 20 }}>Loading...</Text>;
  const fieldIconMap: Record<string, string> = {
    name: 'person',
    email: 'email',
    phoneNumber: 'phone',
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
                {renderField(key, icon)}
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
  picker: {
    flex: 1,
    color: '#444',
    // if your input has padding/border, you can style the wrapper instead
  },
});
