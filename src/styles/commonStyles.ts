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
export const Style = {
  colors: {
    primaryColor: '#1D61E7',
    avatarBackground: '#E6F0FF',
    lightButtonBorder: '#E4E4E4',
    divider: '#E4E4E4',
    dangerText: '#A41615',
    dangerBorder: '#FD170B',
    tagBorder: '#D1D1D1',
    iconGreenColor: '#B3C938',
    iconDark: '#545454',
    iconCall: '#6FC900',
    iconMail: '#C56259',
    iconChat: '#3E9AED',
    iconTimer: '#B57505',
    iconDelete: '#DC3545',
    buttonShadow: '253EA7',
    inputBorder: '#ECF0F2',
    inputShadow: '#149D9D',
    inputText: '#1A1C1E',
    inputLabel: '#3D4F67',
    selectedItem: '#f0f0f0',
    textPrimary: '#1A1C1E',
    bannerTitle: '#B2B2B2',
    error: 'red',
    link: '#3E9AED',
    iconColor: '#FFFFFF',
    backgroundColor: '#FFFFFF',
    black: '#000000',
    buttonText: '#000000',
    lineGradientColor1: '#EBC89490',
    lineGradientColor2: '#B49EF470',
    success: '#25D366',
    mailIcon: '#C56259',
    heading: '#545454',
    signout: '#A2180D',
    bannerText: '#FFFFFF',
    forgotPassword: '#1F53B9',
    white: '#FFFFFF',
    editUserIcon: '#1D61E7',
    userProfileLabel: '#141414',
    seperator: '#E4E4E4',
    placeholderTextColor: '#ACB5BB',
    linkText: '#1F53B9',
    facebook: '#1877F2',
    youtube: '#FF0000',
    website: '#1F53B9',
    disabled: '#6c757d',

    // stepper colors
    strokeCurrent: '#2B87DA',
    strokeFinished: '#B3C938',
    strokeUnFinished: '#aaaaaa',
    separatorUnFinished: '#D1D1D1',
    stepIndicatorFinished: '#e9eecf',
    stepIndicatorUnFinished: '#F4F4F4',
    stepIndicatorCurrent: '#c9e1f7',
    buttonBackground: '#1D61E7',
    infoText: '#53595F',

    //verify otp
    otpBorder: '#4596DE',
  },

  fonts: {
    regular: 'Inter-Regular',
    bold: 'Inter-Bold',
    medium: 'Inter-Medium',
    fontSizeSmall: 12,
    fontSizeMedium: 14,
    fontSizeLarge: 16,
    fontSizeXLarge: 32,
  },

  iconSize: {
    landingScreenCard: 20,
    buttonIcon: 18,
    settingsScreen: 20,
  },
};
