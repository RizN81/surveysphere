// screens/SignupScreen.tsx

import { NativeStackScreenProps } from '@react-navigation/native-stack';
import LottieView from 'lottie-react-native';
import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Button, TextInput } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { RootStackParamList } from '../types/types';
type Props = NativeStackScreenProps<RootStackParamList, 'Signup'>;
export default function SignupScreen({ navigation }: Props) {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <LottieView
        source={require('../../assets/loginsignup.json')}
        autoPlay
        loop
        style={{ height: 200, alignSelf: 'center', marginBottom: 20 }}
      />
      <Text style={styles.title}>Create Account</Text>

      <TextInput
        label="Full Name"
        value={name}
        onChangeText={setName}
        left={<TextInput.Icon icon="account" />}
        style={styles.input}
      />

      <TextInput
        label="Email"
        value={email}
        onChangeText={setEmail}
        left={<TextInput.Icon icon="email" />}
        style={styles.input}
      />

      <TextInput
        label="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        left={<TextInput.Icon icon="lock" />}
        style={styles.input}
      />

      <TextInput
        label="Confirm Password"
        value={confirmPassword}
        onChangeText={setConfirmPassword}
        secureTextEntry
        left={<TextInput.Icon icon="lock-check" />}
        style={styles.input}
      />

      <Button mode="contained" style={styles.signupButton}>
        Sign Up
      </Button>

      <Text style={styles.orText}>Or connect using</Text>
      <View style={styles.socialButtons}>
        <Icon.Button
          name="facebook"
          backgroundColor="#3b5998"
          onPress={() => {}}
        />
        <Icon.Button
          name="google"
          backgroundColor="#db4437"
          onPress={() => {}}
        />
        <Icon.Button
          name="twitter"
          backgroundColor="#1da1f2"
          onPress={() => {}}
        />
      </View>

      <TouchableOpacity onPress={() => navigation.navigate('Login')}>
        <Text style={styles.loginText}>
          Already have an account?{' '}
          <Text style={{ color: '#3b82f6' }}>Login</Text>
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, flexGrow: 1, justifyContent: 'center' },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: { marginBottom: 15, backgroundColor: 'white' },
  signupButton: { marginVertical: 10, borderRadius: 10 },
  orText: { textAlign: 'center', marginVertical: 10, fontWeight: 'bold' },
  socialButtons: { flexDirection: 'row', justifyContent: 'center', gap: 10 },
  loginText: { textAlign: 'center', marginTop: 20 },
});
