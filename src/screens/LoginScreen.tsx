import { NativeStackScreenProps } from '@react-navigation/native-stack';
import LottieView from 'lottie-react-native';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { Button, TextInput } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { commonStyles } from '../styles/commonStyles';
import { RootStackParamList } from '../types/types';
type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;
export default function LoginScreen({ navigation }: Props) {
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');

  return (
    <View style={commonStyles.container}>
      <LottieView
        source={require('../../assets/loginsignup.json')}
        autoPlay
        loop
        style={commonStyles.lottieView}
      />
      <Text style={commonStyles.title}>Welcome to Survey Sphere</Text>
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
      <TouchableOpacity>
        <Text style={commonStyles.forgot}>Forgot Password?</Text>
      </TouchableOpacity>
      <Button mode="contained" style={commonStyles.loginButton}>
        Login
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

      <TouchableOpacity onPress={() => navigation.navigate('Signup')}>
        <Text style={commonStyles.signupText}>
          Don’t have an account?{' '}
          <Text style={commonStyles.textStyle}>Sign Up</Text>
        </Text>
      </TouchableOpacity>
    </View>
  );
}
