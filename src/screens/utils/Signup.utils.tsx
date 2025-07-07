import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';
import { SignupData, User } from '../../common/interfaces/User';
import ToastService from '../../components/Toast/ToastService';
import { UserProfile } from '../../utility/UserProfile';
/**
 * Utility class for handling user signup operations.
 *
 * This class provides methods to handle user signup and form validation.
 * It interacts with Firebase Authentication and Firestore to create a new user,
 * update their profile, and store user data. It also provides feedback using
 * Toast notifications and manages user data persistence.
 *
 * Methods:
 * - handleUserSignup: Asynchronously handles the signup process, including
 *   user creation, profile update, and data storage. It provides success and
 *   error feedback via Toast notifications and executes callback functions
 *   upon success or completion.
 * - validateSignupForm: Validates the signup form data, ensuring all fields
 *   are correctly filled and passwords match. Provides error feedback via
 *   Toast notifications for any validation issues.
 */
export class SignupUtils {
  static handleUserSignup = async (
    { name, email, password }: SignupData,
    onSuccess: () => void,
    onFinally: () => void,
  ) => {
    try {
      const userCredential = await auth().createUserWithEmailAndPassword(
        email.trim(),
        password,
      );

      await userCredential.user.updateProfile({
        displayName: name.trim(),
      });

      await firestore().collection('users').doc(userCredential.user.uid).set({
        name: name.trim(),
        email: email.trim(),
        createdAt: firestore.FieldValue.serverTimestamp(),
      });

      ToastService.success('Success', 'Account created successfully!');
      const user = (await auth().currentUser) as User;
      if (user) await UserProfile.saveUser(user);
      onSuccess();
    } catch (error: any) {
      let errorMessage = 'An error occurred during signup';

      switch (error.code) {
        case 'auth/email-already-in-use':
          errorMessage = 'This email is already registered';
          break;
        case 'auth/invalid-email':
          errorMessage = 'Please enter a valid email address';
          break;
        case 'auth/weak-password':
          errorMessage = 'Password is too weak';
          break;
        case 'auth/network-request-failed':
          errorMessage = 'Network error. Please check your internet connection';
          break;
        default:
          errorMessage = error.message || errorMessage;
      }

      ToastService.error('Signup Error', errorMessage);
    } finally {
      onFinally();
    }
  };
  static validateSignupForm = ({
    name,
    email,
    password,
    confirmPassword,
  }: SignupData): boolean => {
    if (!name.trim()) {
      ToastService.error('Validation Error', 'Please enter your full name');
      return false;
    }
    if (!email.trim()) {
      ToastService.error('Validation Error', 'Please enter your email');
      return false;
    }
    if (!password) {
      ToastService.error('Validation Error', 'Please enter a password');
      return false;
    }
    if (password.length < 6) {
      ToastService.error(
        'Validation Error',
        'Password must be at least 6 characters long',
      );
      return false;
    }
    if (password !== confirmPassword) {
      ToastService.error('Validation Error', 'Passwords do not match');
      return false;
    }
    return true;
  };
}
