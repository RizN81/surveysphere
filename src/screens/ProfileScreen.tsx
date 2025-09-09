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

import { ICity, ICountry, IState } from 'country-state-city';
import { Dropdown } from 'react-native-element-dropdown';
import {
  responsiveScreenWidth,
  responsiveFontSize as rf,
  responsiveHeight as rh,
  responsiveWidth as rw,
} from 'react-native-responsive-dimensions';
import { User } from '../common/interfaces/User';
import CustomHeader from '../components/Header/CustomHeader';
import ToastService from '../components/Toast/ToastService';
import { UserService } from '../services/User.service';
import { Style } from '../styles/commonStyles';
import PatternBackground from '../styles/PatternBackground';
import { ProfilePatterStyle } from '../styles/PatternsStyles';
import { HomeProps } from '../types/Props';
import CountryUtils from '../utility/CountryUtils';
import { UserProfile } from '../utility/UserProfile';

export const ProfileScreen = ({ navigation }: HomeProps) => {
  const uid = auth().currentUser?.uid;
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
  const [countries, setCountries] = useState<ICountry[]>([]);
  const [states, setStates] = useState<IState[]>([]);
  const [cities, setCities] = useState<ICity[]>([]);

  // DropdownPicker states
  const [openCountry, setOpenCountry] = useState(false);
  const [openState, setOpenState] = useState(false);
  const [openCity, setOpenCity] = useState(false);

  const [countryValue, setCountryValue] = useState<string | null>(null);
  const [stateValue, setStateValue] = useState<string | null>(null);
  const [cityValue, setCityValue] = useState<string | null>(null);

  useEffect(() => {
    const fetchProfile = async () => {
      const user = await UserProfile.getUser();
      if (user) {
        setProfile(user);
        setCountryValue(user.country || null);
        setStateValue(user.state || null);
        setCityValue(user.city || null);
      }
      setLoading(false);
    };
    fetchProfile();

    const unsubscribe = auth().onAuthStateChanged(async firebaseUser => {
      if (firebaseUser) {
        const uid = firebaseUser.uid;
        console.log('User is signed in:', uid);
        const user = await UserService.getOrCreateUser(firebaseUser);
        setProfile(user);
        setCountryValue(user.country || null);
        setStateValue(user.state || null);
        setCityValue(user.city || null);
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
    handleChange('state', '' as any);
    handleChange('city', '' as any);

    if (profile.country && profile.state) {
      setCities(CountryUtils.getCitiesOfState(profile.country, profile.state));
    } else {
      setCities([]);
    }
    handleChange('city', '' as any);
  };

  const handleChange = (key: keyof typeof profile, value: string | boolean) => {
    setProfile(prev => ({ ...prev, [key]: value }));
  };

  const handlePickerChange = (key: string, isoCode: string | null) => {
    switch (key) {
      case 'country':
        const stateList = CountryUtils.getStatesByCountry(isoCode ?? '');
        setStates(stateList);
        setStateValue(null);
        setCityValue(null);
        console.log('Selected Country ', isoCode, ' State list ', stateList);
        break;
      case 'state':
        console.log('Country Code ', profile.country, isoCode);
        const citiesList = CountryUtils.getCitiesOfState(
          profile.country ?? '',
          isoCode ?? '',
        );
        setCities(citiesList);
        setCityValue(null);
        console.log('Selected State ', isoCode, ' cities list ', citiesList);
        break;
      case 'city':
        console.log('Selected City ', isoCode);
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
        <View style={[styles.inputWrapper, { zIndex: 3000 }]}>
          <Icon name={icon} size={20} color="#444" style={styles.icon} />
          <Dropdown
            search
            style={[styles.inputControl]}
            value={countryValue}
            maxHeight={200}
            labelField="label"
            valueField="value"
            dropdownPosition="auto"
            data={countries.map(c => ({
              label: c.name,
              value: c.isoCode,
            }))}
            onChange={item => {
              profile.country = item.value;
              setCountryValue(item);
              handlePickerChange('country', item.value);
            }}
            placeholder="Select country..."
          />
        </View>
      );
    }

    if (key === 'state') {
      const disabled = !profile.country;
      return (
        <View style={[styles.inputWrapper, { zIndex: 2000 }]}>
          <Icon name={icon} size={20} color="#444" style={styles.icon} />
          <Dropdown
            search
            style={[styles.inputControl]}
            value={stateValue}
            maxHeight={200}
            labelField="label"
            valueField="value"
            dropdownPosition="auto"
            data={states.map(s => ({
              label: s.name,
              value: s.isoCode,
            }))}
            onChange={item => {
              profile.state = item.value;
              setStateValue(item);
              handlePickerChange('state', item.value);
            }}
            placeholder={
              disabled ? 'Select a country first' : 'Select state...'
            }
          />
        </View>
      );
    }

    if (key === 'city') {
      const disabled = !profile.state || !profile.country;
      return (
        <View style={[styles.inputWrapper, { zIndex: 1000 }]}>
          <Icon name={icon} size={20} color="#444" style={styles.icon} />
          <Dropdown
            value={cityValue}
            search
            style={[styles.inputControl]}
            maxHeight={200}
            labelField="label"
            valueField="value"
            dropdownPosition="auto"
            data={cities.map(ct => ({
              label: ct.name,
              value: ct.name,
            }))}
            onChange={item => {
              profile.city = item.value;
              setCityValue(item);
              handlePickerChange('city', item.value);
            }}
            placeholder={disabled ? 'Select a state first' : 'Select city...'}
          />
        </View>
      );
    }

    // Default TextInput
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
          <ScrollView
            contentContainerStyle={styles.scrollView}
            nestedScrollEnabled={true}
          >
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
  scrollView: {
    padding: 20,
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
    minHeight: 45,
  },
  icon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#000',
  },
  dropdown: {
    flex: 1,
    borderColor: '#ccc',
    borderWidth: 0,
    borderRadius: 8,
    minHeight: 40,
  },
  dropdownContainer: {
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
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
  inputControl: {
    width: '90%',
    // borderWidth: 1,
    // borderColor: Style.colors.inputBorder,
    borderRadius: rw(2.5),
    // marginTop: rh(1.2),
    fontSize: rf(1.8),
    // paddingHorizontal: rw(3.5),
    paddingVertical: rh(1.5),
    fontFamily: Style.fonts.medium,
    color: Style.colors.inputText,
    // backgroundColor: Style.colors.backgroundColor,
    // boxShadow: '0px 1px 2px 0px #E4E5E73D',
  },
});
