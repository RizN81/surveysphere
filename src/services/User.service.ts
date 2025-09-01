import { getApp } from '@react-native-firebase/app';
import { FirebaseAuthTypes } from '@react-native-firebase/auth';
import {
  collection,
  doc,
  serverTimestamp,
} from '@react-native-firebase/firestore';
import { User } from '../common/interfaces/User';

export class UserService {
  static async getOrCreateUser(
    firebaseUser: FirebaseAuthTypes.User,
  ): Promise<User> {
    console.log(
      'UserService FirebaseUser ',
      firebaseUser.uid,
      ' Display Name ',
      firebaseUser.displayName,
    );
    const db = getApp().firestore();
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

  static updateUserProfile = async (uid: string, data: Partial<User>) => {
    try {
      const db = getApp().firestore();
      await doc(collection(db, 'users'), uid).update({
        ...data,
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      console.error('Failed to update profile:', error);
      throw error;
    }
  };
}
