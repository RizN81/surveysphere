import { StackNavigationProp } from '@react-navigation/stack';
import LottieView from 'lottie-react-native';
import React, { useEffect, useRef } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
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
    <View style={styles.container}>
      <LottieView
        ref={animationRef}
        source={require('../../assets/GradientAnimation.json')}
        autoPlay
        loop={true}
        style={styles.animation}
      />
      <Text style={styles.text}>Loading Please wait</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  animation: {
    flex: 1,
    width: responsiveHeight(100),
    height: responsiveWidth(100),
  },
  text: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: [{ translateX: -80 }, { translateY: -10 }],
    fontSize: responsiveFontSize(3),
    fontWeight: 'bold',
    color: '#fff',
    backgroundColor: 'transparent',
  },
});
