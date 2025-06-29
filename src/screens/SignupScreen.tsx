// screens/SignupScreen.tsx

import { useFocusEffect } from '@react-navigation/native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import LottieView from 'lottie-react-native';
import React, { useState } from 'react';
import {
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
      />

      <TextInput
        label="Email"
        value={email}
        onChangeText={setEmail}
        left={<TextInput.Icon icon="email" />}
        style={commonStyles.input}
      />

      <TextInput
        label="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        left={<TextInput.Icon icon="lock" />}
        style={commonStyles.input}
      />

      <TextInput
        label="Confirm Password"
        value={confirmPassword}
        onChangeText={setConfirmPassword}
        secureTextEntry
        left={<TextInput.Icon icon="lock-check" />}
        style={commonStyles.input}
      />

      <Button mode="contained" style={commonStyles.signupButton}>
        Sign Up
      </Button>

      <Text style={commonStyles.orText}>Or connect using</Text>
      <View style={commonStyles.socialButtons}>
        <TouchableOpacity
          style={[commonStyles.socialIcon, commonStyles.fbiconColor]}
          onPress={() => {}}
        >
          <Icon name="facebook" size={20} color="white" />
        </TouchableOpacity>

        <TouchableOpacity
          style={[commonStyles.socialIcon, commonStyles.googleIconColor]}
        >
          <Icon name="google" size={20} color="white" />
        </TouchableOpacity>
      </View>

      <TouchableOpacity onPress={() => navigation.navigate('Login')}>
        <Text style={commonStyles.loginText}>
          Already have an account?{' '}
          <Text style={{ color: '#3b82f6' }}>Login</Text>
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
