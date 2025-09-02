import { FirebaseAuthTypes } from '@react-native-firebase/auth';
import firestore, {
  collection,
  doc,
  serverTimestamp,
} from '@react-native-firebase/firestore';

import { User } from '../common/interfaces/User';
import { DBConstants } from '../constants/Constants';
import { UserProfile } from '../utility/UserProfile';

export class UserService {
  static async getOrCreateUser(
    firebaseUser: FirebaseAuthTypes.User | User,
  ): Promise<User> {
    //Get the saved user if not found then hit the firebase
    const savedUser = await UserProfile.getUser();
    if (savedUser) {
      return savedUser;
    }
    //Get user collection refrence
    const userRef = firestore()
      .collection(DBConstants.UserCollection)
      .doc(firebaseUser.uid);
    //Get User Do
    const userDoc = await userRef.get();
    console.log('User Exists ? ', userDoc.exists());
    if (!userDoc.exists()) {
      // Create new user record
      const newUser: User = {
        uid: firebaseUser.uid,
        name: firebaseUser.displayName ?? 'N/A',
        displayName: firebaseUser.displayName ?? 'N/A',
        email: firebaseUser.email ?? 'N/A',
        createdAt: serverTimestamp() as any,
        photoURL: firebaseUser.photoURL ?? 'N/A',
        phoneNumber: firebaseUser.phoneNumber ?? 'N/A',
        address: 'N/A',
        city: 'N/A',
        state: 'N/A',
        pincode: 'N/A',
        isProfileVisible: false,
      };
      //Save the new user
      await userRef.set(newUser);
      await UserProfile.saveUser(newUser);
      return newUser;
    } else {
      // User exists
      const existingData = userDoc.data();
      const existingUser: User = {
        uid: firebaseUser.uid,
        name: existingData?.name ?? firebaseUser.displayName ?? 'Unknown',
        displayName: firebaseUser.displayName ?? 'Unknown',
        email: firebaseUser.email ?? 'N/A',
        photoURL: firebaseUser.photoURL ?? 'N/A',
        phoneNumber: firebaseUser.phoneNumber ?? 'N/A',
        address: existingData?.address ?? 'N/A',
        city: existingData?.city ?? 'N/A',
        state: existingData?.state ?? 'N/A',
        pincode: existingData?.pincode ?? 'N/A',
        isProfileVisible: existingData?.isProfileVisible ?? false,
        createdAt: existingData?.createdAt ?? 'N/A',
      };
      await UserProfile.saveUser(existingUser);
      return existingUser;
    }
  }

  static updateUserProfile = async (data: Partial<User>) => {
    try {
      const db = firestore();
      await doc(collection(db, DBConstants.UserCollection), data.uid).update({
        ...data,
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      console.error('Failed to update profile:', error);
      throw error;
    }
  };
}
