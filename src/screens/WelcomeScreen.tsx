// screens/WelcomeScreen.tsx

import { NativeStackScreenProps } from '@react-navigation/native-stack';
import LottieView from 'lottie-react-native';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Button } from 'react-native-paper';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import { Messages } from '../constants/Messages';
import { RootStackParamList } from '../types/types';
type Props = NativeStackScreenProps<RootStackParamList, 'Welcome'>;
export default function WelcomeScreen({ navigation }: Props) {
  return (
    <View style={styles.container}>
      <LottieView
        source={require('../../assets/welcome.json')}
        autoPlay
        loop
        style={styles.lottieView}
      />
      <Text style={styles.title}>{Messages.WELCOME}</Text>
      <Text style={styles.subtitle}>{Messages.TAGLINE}</Text>

      <Button
        mode="contained"
        buttonColor="#DEA193"
        rippleColor="white"
        style={styles.loginButton}
        labelStyle={styles.buttonText}
        onPress={() => navigation.navigate('Login')}
      >
        Login
      </Button>
      <Button
        // buttonColor="#DEA193"
        rippleColor="white"
        style={styles.signupButton}
        labelStyle={styles.buttonText}
        textColor="#DEA193"
        onPress={() => navigation.navigate('Signup')}
      >
        Sign Up
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: responsiveFontSize(3.5),
    fontWeight: 'bold',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: responsiveFontSize(2.5),
    color: '#000000',
    marginTop: 10,
    marginBottom: 40,
    paddingHorizontal: 15,
    textAlign: 'center',
    width: responsiveWidth(100),
  },
  loginButton: {
    width: responsiveWidth(70),
    padding: 5,
    borderRadius: 10,
    marginBottom: 10,
  },
  buttonText: {
    fontSize: responsiveFontSize(2.4),
  },

  signupButton: {
    width: responsiveWidth(70),
    padding: 5,
    borderRadius: 10,
  },
  lottieView: {
    height: responsiveHeight(30),
    width: responsiveWidth(50),
    alignSelf: 'center',
    marginBottom: 20,
    backgroundColor: 'transparent',
  },
});
