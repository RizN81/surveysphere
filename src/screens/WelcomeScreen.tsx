// screens/WelcomeScreen.tsx

import { NativeStackScreenProps } from '@react-navigation/native-stack';
import LottieView from 'lottie-react-native';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Button } from 'react-native-paper';
import { responsiveFontSize } from 'react-native-responsive-dimensions';
import { Messages } from '../constants/Messages';
import { commonStyles } from '../styles/commonStyles';
import { RootStackParamList } from '../types/types';
type Props = NativeStackScreenProps<RootStackParamList, 'Welcome'>;
export default function WelcomeScreen({ navigation }: Props) {
  return (
    <View style={[commonStyles.container]}>
      <LottieView
        source={require('../../assets/welcome.json')}
        autoPlay
        loop
        style={commonStyles.lottieView}
      />
      <Text style={commonStyles.title}>{Messages.WELCOME}</Text>
      <Text style={commonStyles.subtitle}>{Messages.TAGLINE}</Text>

      <Button
        mode="elevated"
        buttonColor="#DEA193"
        style={commonStyles.loginButton}
        labelStyle={commonStyles.buttonText}
        onPress={() => navigation.navigate('Login')}
      >
        Login
      </Button>
      <Button
        mode="outlined"
        style={commonStyles.loginButton}
        textColor="#DEA193"
        labelStyle={styles.buttonText}
        onPress={() => navigation.navigate('Signup')}
      >
        Sign Up
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  buttonText: {
    fontSize: responsiveFontSize(2.4),
  },
});
