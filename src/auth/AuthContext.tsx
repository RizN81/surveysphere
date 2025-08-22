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
        setUser(currentUser);
        await UserProfile.saveUser(currentUser);
        return currentUser;
      } catch (error) {
        console.error('Error getting or creating user:', error);
        const fallbackUser: User = {
          uid: firebaseUser.uid,
          email: firebaseUser.email,
          name: firebaseUser.displayName ?? '',
          displayName: firebaseUser.displayName ?? '',
        };
        await UserProfile.saveUser(fallbackUser);
        return fallbackUser;
      }
    },
    [],
  );

  const refreshUser = async () => {
    const currentUser = auth().currentUser;
    if (currentUser) {
      console.log('🔄 Refreshing user...');
      await getUserData(currentUser);
    }
  };
  const signOut = async () => {
    try {
      const currentUser = auth().currentUser;
      if (!currentUser) {
      } else {
        await auth().signOut();
      }

      // Clear local session data
      await UserProfile.clearUser();
      await AppSettings.clearSettings();
      setUser(null);
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  useEffect(() => {
    const unsubscribe = auth().onAuthStateChanged(async firebaseUser => {
      try {
        if (firebaseUser) {
          await getUserData(firebaseUser);
        } else {
          const storedUser = await UserProfile.getUser();
          if (storedUser) {
            setUser(storedUser);
          } else {
            setUser(null);
          }
        }
      } finally {
        setLoading(false);
      }
    });

    return unsubscribe;
  }, [getUserData]);

  const value: AuthContextType = {
    user,
    loading,
    signOut,
    refreshUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
