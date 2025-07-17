import LottieView from 'lottie-react-native';
import React, { useRef } from 'react';
import { Text, View } from 'react-native';
import { welcomeStyles } from '../styles/commonStyles';

export default function SplashScreen() {
  const animationRef = useRef<React.ComponentRef<typeof LottieView>>(null);

  return (
    <View style={welcomeStyles.container}>
      <LottieView
        ref={animationRef}
        source={require('../../assets/GradientAnimation.json')}
        autoPlay
        loop={true}
        style={welcomeStyles.animation}
      />
      <Text style={welcomeStyles.text}>Loading Please wait</Text>
    </View>
  );
}
