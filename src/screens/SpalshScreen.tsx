import { StackNavigationProp } from '@react-navigation/stack';
import LottieView from 'lottie-react-native';
import React, { useEffect, useRef } from 'react';
import { Text, View } from 'react-native';
import { welcomeStyles } from '../styles/commonStyles';
type Props = {
  navigation: StackNavigationProp<any, any>;
};

export default function SplashScreen({ navigation }: Props) {
  const animationRef = useRef<React.ElementRef<typeof LottieView>>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace('Welcome');
    }, 5000);

    return () => clearTimeout(timer);
  }, [navigation]);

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
