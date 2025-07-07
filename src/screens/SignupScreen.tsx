import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';
import { useFocusEffect } from '@react-navigation/native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import LottieView from 'lottie-react-native';
import React, { useState } from 'react';
import {
  Alert,
  BackHandler,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Button, TextInput } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { commonStyles } from '../styles/commonStyles';
import { RootStackParamList } from '../types/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Signup'>;

export default function SignupScreen({ navigation }: Props) {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

  useFocusEffect(
    React.useCallback(() => {
      const onBackPress = () => {
        navigation.replace('Login');
        return true;
      };

      const backHandler = BackHandler.addEventListener(
        'hardwareBackPress',
        onBackPress,
      );

      return () => backHandler.remove();
    }, [navigation]),
  );

  const validateForm = () => {
    if (!name.trim()) {
      Alert.alert('Error', 'Please enter your full name');
      return false;
    }
    if (!email.trim()) {
      Alert.alert('Error', 'Please enter your email');
      return false;
    }
    if (!password) {
      Alert.alert('Error', 'Please enter a password');
      return false;
    }
    if (password.length < 6) {
      Alert.alert('Error', 'Password must be at least 6 characters long');
      return false;
    }
    if (password !== confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return false;
    }
    return true;
  };

  const handleSignup = async () => {
    if (!validateForm()) return;

    setLoading(true);
    try {
      // Create user account
      const userCredential = await auth().createUserWithEmailAndPassword(
        email.trim(),
        password,
      );

      // Update user profile with display name
      await userCredential.user.updateProfile({
        displayName: name.trim(),
      });

      // Save additional user data to Firestore
      await firestore().collection('users').doc(userCredential.user.uid).set({
        name: name.trim(),
        email: email.trim(),
        createdAt: firestore.FieldValue.serverTimestamp(),
      });

      Alert.alert('Success', 'Account created successfully!', [
        { text: 'OK', onPress: () => navigation.navigate('Login') },
      ]);
    } catch (error: any) {
      let errorMessage = 'An error occurred during signup';

      switch (error.code) {
        case 'auth/email-already-in-use':
          errorMessage = 'This email is already registered';
          break;
        case 'auth/invalid-email':
          errorMessage = 'Please enter a valid email address';
          break;
        case 'auth/weak-password':
          errorMessage = 'Password is too weak';
          break;
        case 'auth/network-request-failed':
          errorMessage = 'Network error. Please check your internet connection';
          break;
        default:
          errorMessage = error.message || 'An error occurred during signup';
      }

      Alert.alert('Signup Error', errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={commonStyles.container}>
      <LottieView
        source={require('../../assets/loginsignup.json')}
        autoPlay
        loop
        style={commonStyles.lottieView}
      />
      <Text style={commonStyles.title}>Create Account</Text>

      <TextInput
        label="Full Name"
        value={name}
        onChangeText={setName}
        left={<TextInput.Icon icon="account" />}
        style={commonStyles.input}
        disabled={loading}
      />

      <TextInput
        label="Email"
        value={email}
        onChangeText={setEmail}
        left={<TextInput.Icon icon="email" />}
        style={commonStyles.input}
        keyboardType="email-address"
        autoCapitalize="none"
        disabled={loading}
      />

      <TextInput
        label="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        left={<TextInput.Icon icon="lock" />}
        style={commonStyles.input}
        disabled={loading}
      />

      <TextInput
        label="Confirm Password"
        value={confirmPassword}
        onChangeText={setConfirmPassword}
        secureTextEntry
        left={<TextInput.Icon icon="lock-check" />}
        style={commonStyles.input}
        disabled={loading}
      />

      <Button
        mode="elevated"
        buttonColor="#DEA193"
        textColor="#FFFFFF"
        style={commonStyles.signupButton}
        onPress={handleSignup}
        loading={loading}
        disabled={loading}
      >
        {loading ? 'Creating Account...' : 'Sign Up'}
      </Button>

      <Text style={commonStyles.orText}>Or connect using</Text>
      <View style={commonStyles.socialButtons}>
        <TouchableOpacity
          style={[commonStyles.socialIcon, commonStyles.fbiconColor]}
          onPress={() => {}}
          disabled={loading}
        >
          <Icon name="facebook" size={20} color="white" />
        </TouchableOpacity>

        <TouchableOpacity
          style={[commonStyles.socialIcon, commonStyles.googleIconColor]}
          disabled={loading}
        >
          <Icon name="google" size={20} color="white" />
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        onPress={() => navigation.navigate('Login')}
        disabled={loading}
      >
        <Text style={commonStyles.loginText}>
          Already have an account?{' '}
          <Text style={{ color: '#3b82f6' }}>Login</Text>
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
