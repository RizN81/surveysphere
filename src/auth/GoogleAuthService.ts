import auth from '@react-native-firebase/auth';
import {
  GoogleSignin,
  SignInResponse,
} from '@react-native-google-signin/google-signin';
import { User } from '../common/interfaces/User';
import { AppSettings } from '../utility/AppSettings';
import { UserProfile } from '../utility/UserProfile';

GoogleSignin.configure({
  webClientId:
    '727921090579-7qg4lh4ql020no3jdb8rp2sfo3dmp9um.apps.googleusercontent.com',
  offlineAccess: true,
});

export const GoogleAuthService = {
  signInWithGoogle: async () => {
    try {
      //Before starting a new Google sign-in, we need to clear storage & app settings.
      UserProfile.clearUser();
      AppSettings.clearSettings();
      await GoogleSignin.hasPlayServices({
        showPlayServicesUpdateDialog: true,
      });
      const userInfo: SignInResponse = await GoogleSignin.signIn();
      if (!userInfo || !userInfo.data) {
        throw new Error('Google ID Token not available');
      }
      const googleCredential = auth.GoogleAuthProvider.credential(
        userInfo.data.idToken,
      );
      const userCredential = await auth().signInWithCredential(
        googleCredential,
      );

      const user = userCredential.user;
      return {
        uid: user.uid,
        name: user.displayName,
        email: user.email,
        photoURL: user.photoURL,
        displayName: user.displayName,
      } as User;
    } catch (error) {
      throw error;
    }
  },
  restoreSession: async () => {
    try {
      const userInfo = await GoogleSignin.signInSilently();
      if (userInfo?.data?.idToken) {
        const googleCredential = auth.GoogleAuthProvider.credential(
          userInfo.data.idToken,
        );
        await auth().signInWithCredential(googleCredential);
        return userInfo;
      }
      return null;
    } catch (err) {
      console.log('Silent sign-in failed:', err);
      return null;
    }
  },
  singOut: async () => {
    await GoogleSignin.signOut();
    // await GoogleSignin.getTokens();
  },
};
