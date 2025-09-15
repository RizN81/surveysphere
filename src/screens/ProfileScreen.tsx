import auth from '@react-native-firebase/auth';
import React, { useEffect, useState } from 'react';
import {
  Image,
  KeyboardAvoidingView,
  Platform,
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

import { ICity, IState } from 'country-state-city';
import { Dropdown } from 'react-native-element-dropdown';
import {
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
import { CountryDropdownItem } from '../types/types';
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
  const fieldOrder: (keyof typeof fieldIconMap)[] = [
    'name',
    'email',
    'phoneNumber',
    'country',
    'state',
    'city',
    'address',
    'pincode',
  ];
  const [countries, setCountries] = useState<CountryDropdownItem[]>([]);
  const [states, setStates] = useState<IState[]>([]);
  const [cities, setCities] = useState<ICity[]>([]);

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
    const mapped = CountryUtils.getAllCountries().map(c => ({
      label: c.name,
      value: c.isoCode,
      flag: `https://flagcdn.com/w20/${c.isoCode.toLowerCase()}.png`,
    }));
    setCountries(mapped);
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
        break;
      case 'state':
        const citiesList = CountryUtils.getCitiesOfState(
          profile.country ?? '',
          isoCode ?? '',
        );
        setCities(citiesList);
        setCityValue(null);
        break;
    }
  };
  const renderItem = (item: any) => (
    <View style={styles.item}>
      <Image source={{ uri: item.flag }} style={styles.flag} />
      <Text style={styles.itemText}>{item.label}</Text>
    </View>
  );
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
            style={styles.dropdown}
            containerStyle={styles.dropdownContainer}
            placeholderStyle={styles.placeholderStyle}
            selectedTextStyle={styles.selectedTextStyle}
            inputSearchStyle={styles.inputSearchStyle}
            itemTextStyle={styles.itemTextStyle}
            value={countryValue}
            labelField="label"
            valueField="value"
            dropdownPosition="auto"
            data={countries.map(c => ({
              label: c.label,
              value: c.value,
              flag: `https://flagcdn.com/w20/${c.value.toLowerCase()}.png`,
            }))}
            renderItem={renderItem}
            renderLeftIcon={() =>
              countryValue ? (
                <Image
                  source={{
                    uri: countries.find(c => c.value === countryValue)?.flag,
                  }}
                  style={styles.flag}
                />
              ) : null
            }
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
            style={styles.dropdown}
            containerStyle={styles.dropdownContainer}
            placeholderStyle={styles.placeholderStyle}
            selectedTextStyle={styles.selectedTextStyle}
            inputSearchStyle={styles.inputSearchStyle}
            itemTextStyle={styles.itemTextStyle}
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
            style={styles.dropdown}
            containerStyle={styles.dropdownContainer}
            placeholderStyle={styles.placeholderStyle}
            selectedTextStyle={styles.selectedTextStyle}
            inputSearchStyle={styles.inputSearchStyle}
            itemTextStyle={styles.itemTextStyle}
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
          <KeyboardAvoidingView
            style={{ flex: 1 }}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
            keyboardVerticalOffset={Platform.OS === 'ios' ? 80 : 0} // adjust offset for header height
          >
            <ScrollView
              contentContainerStyle={styles.scrollView}
              nestedScrollEnabled={true}
              keyboardShouldPersistTaps="handled"
            >
              {/* {Object.entries(fieldIconMap).map(([key, icon]) => (
                <View key={key} style={styles.inputContainer}>
                  <Text style={styles.label}>
                    {key.replace(/^\w/, c => c.toUpperCase())}
                  </Text>
                  {renderField(key, icon)}
                </View>
              ))} */}
              {fieldOrder.map(key => (
                <View key={key} style={styles.inputContainer}>
                  <Text style={styles.label}>
                    {key.replace(/^\w/, c => c.toUpperCase())}
                  </Text>
                  {renderField(key, fieldIconMap[key])}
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
          </KeyboardAvoidingView>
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
    color: '#000000',
    marginBottom: 6,
    marginLeft: 4,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderColor: '#ddd',
    borderWidth: 1,
    borderRadius: rw(2.5),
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
    width: rw(40),
    flexDirection: 'row',
    backgroundColor: '#444',
    paddingVertical: 14,
    borderRadius: rw(2.5),
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: rh(1.2),
    shadowColor: '#E4E5E73D',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 4,
  },
  buttonText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: '600',
  },

  dropdown: {
    width: rw(75),
    borderRadius: rw(2.5),
    fontSize: rf(1.8),
    paddingVertical: rh(1.5),
    fontFamily: Style.fonts.medium,
    color: Style.colors.inputText,
    backgroundColor: Style.colors.backgroundColor,
    boxShadow: '0px 1px 2px 0px #E4E5E73D',
  },
  dropdownContainer: {
    borderRadius: rw(2.5),
    backgroundColor: '#F6F4F1',
    paddingVertical: 8,
  },
  placeholderStyle: {
    fontSize: 14,
    color: '#999',
  },
  selectedTextStyle: {
    fontSize: 14,
    color: '#333',
  },
  inputSearchStyle: {
    borderRadius: rw(2.5),
    borderColor: '#ddd',
    backgroundColor: '#fff',
    fontSize: 14,
    color: '#333',
  },
  itemTextStyle: {
    fontSize: 14,
    paddingVertical: 5,
    paddingHorizontal: 12,
    color: '#333',
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 12,
  },
  flag: {
    width: 20,
    height: 15,
    marginRight: 8,
    borderRadius: 2,
  },
  itemText: {
    fontSize: 14,
    color: '#333',
  },
});
