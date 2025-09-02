import auth from '@react-native-firebase/auth';
import { GoogleAuthService } from '../../auth/GoogleAuthService';
import ToastService from '../../components/Toast/ToastService';
import { UserService } from '../../services/User.service';
import { AppSettings } from '../../utility/AppSettings';
import { UserProfile } from '../../utility/UserProfile';

/**
 * Utility class for handling login-related operations.
 *
 * Methods:
 * - checkDisclaimerAccepted: Checks if the user has accepted the disclaimer.
 * - handleDisclaimerAccept: Sets the disclaimer acceptance status.
 * - validateLoginForm: Validates the login form fields.
 * - handleLogin: Handles user login with email and password.
 * - handleGoogleLogin: Handles user login via Google.
 * - handleFacebookLogin: Handles user login via Facebook.
 */ export class LoginUtils {
  static checkDisclaimerAccepted = async () => {
    const accepted = Boolean(await AppSettings.isDisclaimerAccepted());
    return accepted;
  };

  static handleDisclaimerAccept = async (isDisclaimerAccepted: string) => {
    await AppSettings.setDisclaimerAccepted(isDisclaimerAccepted);
  };
  static validateLoginForm = (email: string, password: string): boolean => {
    if (!email.trim()) {
      ToastService.error('Validation Error', 'Please enter your email');
      return false;
    }
    if (!password) {
      ToastService.error('Validation Error', 'Please enter your password');
      return false;
    }
    if (password.length < 6) {
      ToastService.error(
        'Validation Error',
        'Password must be at least 6 characters long',
      );
      return false;
    }
    return true;
  };
  static handleLogin = async (
    email: string,
    password: string,
    onSuccess: () => void,
    onFinally: () => void,
  ) => {
    try {
      await auth().signInWithEmailAndPassword(
        email.trim().toLocaleLowerCase(),
        password,
      );
      const user = await auth().currentUser;
      if (user) {
        console.log('User Login Done Calling Create or Get user');
        const firebaseUser = await UserService.getOrCreateUser(user);
        console.log('User Login ', firebaseUser);
        if (user) await UserProfile.saveUser(firebaseUser);
        ToastService.success('Success', 'Logged in successfully!');
        onSuccess();
      } else {
        onFinally();
      }
    } catch (error: any) {
      let errorMessage = 'Login failed. Please try again.';

      switch (error.code) {
        case 'auth/user-not-found':
          errorMessage = 'No account found with this email';
          break;
        case 'auth/wrong-password':
          errorMessage = 'Incorrect password';
          break;
        case 'auth/invalid-email':
          errorMessage = 'Please enter a valid email address';
          break;
        case 'auth/network-request-failed':
          errorMessage = 'Network error. Please check your connection';
          break;
        default:
          errorMessage = error.message || errorMessage;
      }

      ToastService.error('Login Error', errorMessage);
    } finally {
      onFinally();
    }
  };
  static handleGoogleLogin = async () => {
    try {
      const user = await GoogleAuthService.signInWithGoogle();
      console.log('Google Login User ', user);
      await UserService.getOrCreateUser(user);
      ToastService.success('Success', 'Logged in with Google!');
      return true;
    } catch (error: any) {
      console.error('Google Login Error:', error);
      ToastService.error(
        'Login Failed',
        error.message || 'Could not login with Google',
      );
    }
    return false;
  };
  static handleFacebbokLogin = async () => {};
}
