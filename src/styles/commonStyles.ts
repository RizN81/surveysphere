import { StyleSheet } from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
export const welcomeStyles = StyleSheet.create({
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
export const commonStyles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    backgroundColor: '#fff',
  },

  title: {
    textAlign: 'center',
    fontSize: responsiveFontSize(3.5),
    fontWeight: 'bold',
    marginBottom: 10,
  },

  subtitle: {
    textAlign: 'center',
    fontSize: responsiveFontSize(2.0),
    color: '#000000',
    marginTop: 10,
    marginBottom: 40,
  },

  input: {
    backgroundColor: '#fff',
    marginBottom: 8,
  },

  button: {
    width: responsiveWidth(60),
    paddingVertical: responsiveHeight(1.5),
    borderRadius: 10,
    alignSelf: 'center',
    marginVertical: 10,
  },

  buttonText: {
    fontSize: responsiveFontSize(2.4),
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
  },

  socialButtonsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 15,
    marginVertical: 10,
  },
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

  orText: {
    textAlign: 'center',
    fontSize: responsiveFontSize(2),
    fontWeight: '500',
    marginVertical: 10,
  },
  loginButton: {
    marginVertical: 10,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },

  signupButton: {
    marginVertical: 10,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  loginText: { textAlign: 'center', marginTop: 20 },
  forgot: { textAlign: 'right', marginBottom: 10, color: '#3b82f6' },
  signupText: { textAlign: 'center', marginTop: 20 },
  textStyle: { color: '#3b82f6' },
});
