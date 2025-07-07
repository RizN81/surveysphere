import { StackNavigationProp } from '@react-navigation/stack';
import LottieView from 'lottie-react-native';
import React, { useEffect, useRef } from 'react';
import { Text, View } from 'react-native';
import { welcomeStyles } from '../styles/commonStyles';
import { UserProfile } from '../utility/UserProfile';
type Props = {
  navigation: StackNavigationProp<any, any>;
};

export default function SplashScreen({ navigation }: Props) {
  const animationRef = useRef<React.ComponentRef<typeof LottieView>>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      UserProfile.isLoggedIn().then(isLoggedIn => {
        if (!isLoggedIn) {
          navigation.replace('Welcome');
        } else {
          navigation.replace('Home');
        }
      });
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
