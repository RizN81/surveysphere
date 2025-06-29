import { NativeStackScreenProps } from '@react-navigation/native-stack';
import LottieView from 'lottie-react-native';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Button, TextInput } from 'react-native-paper';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { RootStackParamList } from '../types/types';
type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;
export default function LoginScreen({ navigation }: Props) {
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');

  return (
    <View style={styles.container}>
      <LottieView
        source={require('../../assets/loginsignup.json')}
        autoPlay
        loop
        style={styles.lottieView}
      />
      <Text style={styles.title}>Welcome to Survey Sphere</Text>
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
      <TouchableOpacity>
        <Text style={styles.forgot}>Forgot Password?</Text>
      </TouchableOpacity>
      <Button mode="contained" style={styles.loginButton}>
        Login
      </Button>

      <Text style={styles.orText}>Or connect using</Text>
      <View style={styles.socialButtons}>
        <TouchableOpacity
          style={[styles.socialIcon, styles.fbiconColor]}
          onPress={() => {}}
        >
          <Icon name="facebook" size={24} color="white" />
        </TouchableOpacity>

        <TouchableOpacity style={[styles.socialIcon, styles.googleIconColor]}>
          <Icon name="google" size={24} color="white" />
        </TouchableOpacity>
      </View>

      <TouchableOpacity onPress={() => navigation.navigate('Signup')}>
        <Text style={styles.signupText}>
          Don’t have an account? <Text style={styles.textStye}>Sign Up</Text>
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, justifyContent: 'center', flex: 1 },
  title: {
    fontSize: responsiveFontSize(3),
    fontWeight: 'bold',
    marginBottom: 20,
  },
  input: { marginBottom: 15, backgroundColor: 'white' },
  forgot: { textAlign: 'right', marginBottom: 10, color: '#3b82f6' },
  loginButton: { marginVertical: 10, borderRadius: 10 },
  orText: { textAlign: 'center', marginVertical: 10, fontWeight: 'bold' },
  //   socialButtons: { flexDirection: 'row', justifyContent: 'center', gap: 10 },
  signupText: { textAlign: 'center', marginTop: 20 },
  textStye: { color: '#3b82f6' },
  lottieView: {
    height: responsiveHeight(30),
    width: responsiveWidth(50),
    alignSelf: 'center',
    marginBottom: 20,
    backgroundColor: 'transparent',
  },
  socialButtons: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 15, // use spacing if you're using Expo SDK 50+, else use margin
    marginTop: 10,
  },
  socialIcon: {
    padding: 12,
    borderRadius: 8,
    marginHorizontal: 5,
  },
  fbiconColor: {
    backgroundColor: '#3b5998',
  },
  googleIconColor: {
    backgroundColor: '#db4437',
  },
});
