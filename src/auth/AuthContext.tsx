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
        console.log('[AppNavigator] user:', currentUser);
        setUser(currentUser);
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

  const refreshUser = async () => {
    const currentUser = auth().currentUser;
    if (currentUser) {
      const userData = await getUserData(currentUser);
      setUser(userData ?? null);
    }
  };

  const signOut = async () => {
    try {
      await auth().signOut();
    } catch (error) {
      console.error('Error signing out:', error);
      throw error;
    }
  };

  useEffect(() => {
    const unsubscribe = auth().onAuthStateChanged(async firebaseUser => {
      console.log('[AuthProvider] Firebase user changed:', firebaseUser);
      if (firebaseUser) {
        const userData = await getUserData(firebaseUser);
        setUser(userData ?? null);
      } else {
        setUser(null);
      }
      setLoading(false);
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
