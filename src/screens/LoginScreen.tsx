/* eslint-disable react-hooks/exhaustive-deps */
import { useFocusEffect } from '@react-navigation/native';
import LottieView from 'lottie-react-native';
import React, { useEffect, useState } from 'react';
import { BackHandler, Text, TouchableOpacity, View } from 'react-native';
import { Button, PaperProvider, TextInput } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import DisclaimerModal from '../components/Modal/DisclaimerModal';
import { useModal } from '../components/Modal/ModalService';
import { Messages } from '../constants/Messages';
import { commonStyles } from '../styles/commonStyles';
import { LoginProps } from '../types/Props';
import { LoginUtils } from './utils/Login.utils';
export default function LoginScreen({ navigation }: LoginProps) {
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const { showModal } = useModal();
  const [showDisclaimer, setShowDisclaimer] = useState(false);
  const [loading, setLoading] = useState(false);
  useFocusEffect(
    React.useCallback(() => {
      const onBackPress = () => {
        showConfirmDialog();
        return true;
      };

      const backHandler = BackHandler.addEventListener(
        'hardwareBackPress',
        onBackPress,
      );
      return () => backHandler.remove();
    }, []),
  );
  useEffect(() => {
    LoginUtils.checkDisclaimerAccepted().then(isDisclaimerAccepted => {
      if (!isDisclaimerAccepted) {
        setShowDisclaimer(true);
      }
    });
  }, []);
  const handleDisclaimerAccept = async () => {
    await LoginUtils.handleDisclaimerAccept('false');
    setShowDisclaimer(false);
  };

  const handleLoginPress = async () => {
    if (!LoginUtils.validateLoginForm(email, password)) return;
    setLoading(true);
    await LoginUtils.handleLogin(
      email,
      password,
      () => navigation.navigate('Main', { screen: 'Home' }),
      () => setLoading(false),
    );
  };

  const showConfirmDialog = () => {
    showModal({
      title: 'Leaving ?',
      message: 'Are you sure you want to exit?',
      confirmText: 'Yes, Please',
      cancelText: 'Nope',
      onConfirm: () => {
        BackHandler.exitApp();
      },
    });
  };
  const handleGoogleLogin = async () => {
    setLoading(true);
    const result = await LoginUtils.handleGoogleLogin();
    // if (result) {
    //   navigation.navigate('Home');
    // }
    setLoading(false);
  };

  return (
    <PaperProvider>
      <View style={commonStyles.container}>
        <LottieView
          source={require('../../assets/loginsignup.json')}
          autoPlay
          loop
          style={commonStyles.lottieView}
        />
        <Text style={commonStyles.title}>{Messages.WELCOME}</Text>
        <TextInput
          label="Email"
          value={email}
          onChangeText={setEmail}
          left={<TextInput.Icon icon="email" color={'#000000'} />}
          textColor="#000000"
          style={commonStyles.input}
        />
        <TextInput
          label="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          left={<TextInput.Icon icon="lock" color={'#000000'} />}
          textColor="#000000"
          style={commonStyles.input}
        />
        <TouchableOpacity>
          <Text style={commonStyles.forgot}>Forgot Password?</Text>
        </TouchableOpacity>
        <Button
          mode="elevated"
          buttonColor="#DEA193"
          textColor="#694C45"
          onPress={handleLoginPress}
          labelStyle={commonStyles.buttonText}
          style={commonStyles.loginButton}
          loading={loading}
          disabled={loading}
        >
          {loading ? 'Logging in...' : 'Login'}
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
            onPress={async () => {
              handleGoogleLogin();
            }}
            disabled={loading}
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
      <DisclaimerModal
        visible={showDisclaimer}
        onAccept={handleDisclaimerAccept}
        onDecline={() => {
          setShowDisclaimer(false);
          BackHandler.exitApp();
        }}
      />
    </PaperProvider>
  );
}
