import { FirebaseAuthTypes } from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';
import { User } from '../common/interfaces/User';

export class UserService {
  static async getOrCreateUser(
    firebaseUser: FirebaseAuthTypes.User,
  ): Promise<User> {
    const userRef = firestore().collection('users').doc(firebaseUser.uid);
    console.log('userRef ', userRef);
    const userDoc = await userRef.get();
    console.log('userDoc ', userDoc.exists());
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
}
