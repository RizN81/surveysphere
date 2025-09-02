import auth, { FirebaseAuthTypes } from '@react-native-firebase/auth';
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';
import { AuthContextType } from '../common/interfaces/AuthContextType';
import { User } from '../common/interfaces/User';
import { UserService } from '../services/User.service';
import { AppSettings } from '../utility/AppSettings';
import { UserProfile } from '../utility/UserProfile';
import { GoogleAuthService } from './GoogleAuthService';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: React.ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const getUserData = useCallback(
    async (firebaseUser: FirebaseAuthTypes.User) => {
      try {
        const currentUser = await UserService.getOrCreateUser(firebaseUser);
        return currentUser;
      } catch (error) {
        console.error('Error getting or creating user:', error);
        return {
          uid: firebaseUser.uid,
          email: firebaseUser.email,
          name: firebaseUser.displayName ?? '',
          displayName: firebaseUser.displayName ?? '',
        };
      }
    },
    [],
  );

  useEffect(() => {
    // ✅ Always use onAuthStateChanged, not currentUser
    const unsubscribe = auth().onAuthStateChanged(async firebaseUser => {
      console.log('🔥 Firebase user changed:', firebaseUser?.uid);

      if (firebaseUser) {
        const profile = await getUserData(firebaseUser);
        setUser(profile ?? null);
      } else {
        setUser(null);
      }

      setLoading(false);
    });

    return unsubscribe; // cleanup listener
  }, [getUserData]);

  const refreshUser = async () => {
    const currentUser = auth().currentUser;
    if (currentUser) {
      const profile = await getUserData(currentUser);
      setUser(profile ?? null);
    }
  };

  const signOut = async () => {
    try {
      await auth().signOut();
      await GoogleAuthService.singOut();
      await UserProfile.clearUser();
      await AppSettings.clearSettings();
      setUser(null);
    } catch (error) {
      console.error('Error signing out:', error);
      throw error;
    }
  };

  const value: AuthContextType = {
    user,
    loading,
    signOut,
    refreshUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
