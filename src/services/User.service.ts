import { FirebaseAuthTypes } from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';
import { User } from '../common/interfaces/User';

export class UserService {
  static async getOrCreateUser(
    firebaseUser: FirebaseAuthTypes.User,
  ): Promise<User> {
    const userRef = firestore().collection('users').doc(firebaseUser.uid);
    const userDoc = await userRef.get();
    if (!userDoc.exists()) {
      // Create new user record
      const newUser: User = {
        uid: firebaseUser.uid,
        name: firebaseUser.displayName ?? '',
        displayName: firebaseUser.displayName ?? '',
        email: firebaseUser.email ?? '',
        createdAt: firestore.FieldValue.serverTimestamp() as any,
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
      await firestore()
        .collection('users')
        .doc(uid)
        .update({
          ...data,
          updatedAt: firestore.FieldValue.serverTimestamp(),
        });
    } catch (error) {
      console.error('Failed to update profile:', error);
      throw error;
    }
  };
}
