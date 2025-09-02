import { FirebaseAuthTypes } from '@react-native-firebase/auth';
import firestore, {
  collection,
  doc,
  serverTimestamp,
} from '@react-native-firebase/firestore';

import { User } from '../common/interfaces/User';
import { UserProfile } from '../utility/UserProfile';

export class UserService {
  static async getOrCreateUser(
    firebaseUser: FirebaseAuthTypes.User,
  ): Promise<User> {
    const savedUsers = await UserProfile.getUser();
    if (savedUsers) {
      return savedUsers;
    }
    const db = firestore();
    const userRef = doc(collection(db, 'users'), firebaseUser.uid);
    const userDoc = await userRef.get();
    if (!userDoc.exists()) {
      // Create new user record
      const newUser: User = {
        uid: firebaseUser.uid,
        name: firebaseUser.displayName ?? '',
        displayName: firebaseUser.displayName ?? '',
        email: firebaseUser.email ?? '',
        createdAt: serverTimestamp() as any,
      };
      await userRef.set(newUser);
      return newUser;
    } else {
      // User exists
      const existingData = userDoc.data();
      return {
        uid: firebaseUser.uid,
        name: existingData?.name ?? firebaseUser.displayName ?? '',
        displayName: firebaseUser.displayName ?? '',
        email: firebaseUser.email ?? '',
      };
    }
  }

  static updateUserProfile = async (data: Partial<User>) => {
    try {
      const db = firestore();
      await doc(collection(db, 'users'), data.uid).update({
        ...data,
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      console.error('Failed to update profile:', error);
      throw error;
    }
  };
}
