import React, { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged, User as FirebaseUser } from 'firebase/auth';
import { auth, db } from '../firebase/firebaseConfig';
import { doc, getDoc, onSnapshot } from 'firebase/firestore';
import { UserInfo } from '../types';
import { syncUserProfile } from '../firebase/auth';
import { handleFirestoreError, OperationType } from '../firebase/errorUtils';

interface AuthContextType {
  user: FirebaseUser | null;
  userInfo: UserInfo | null;
  loading: boolean;
  refreshUserInfo: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  userInfo: null,
  loading: true,
  refreshUserInfo: async () => {}
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [userInfo, setUserInfo] = useState<UserInfo | null>(null);
  const [loading, setLoading] = useState(true);

  const refreshUserInfo = async () => {
    if (user) {
      const userPath = `users/${user.uid}`;
      try {
        const userRef = doc(db, 'users', user.uid);
        const snap = await getDoc(userRef);
        if (snap.exists()) {
          setUserInfo(snap.data() as UserInfo);
        }
      } catch (err) {
        handleFirestoreError(err, OperationType.GET, userPath);
      }
    }
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        try {
          const profile = await syncUserProfile(currentUser);
          setUserInfo(profile);
          
          // Live synchronize the score and level from Firestore so UI responds instantly
          const userPath = `users/${currentUser.uid}`;
          const userRef = doc(db, 'users', currentUser.uid);
          const unsubProfileSnap = onSnapshot(userRef, (docSnap) => {
            if (docSnap.exists()) {
              setUserInfo(docSnap.data() as UserInfo);
            }
          }, (err) => {
            handleFirestoreError(err, OperationType.GET, userPath);
          });
          
          setLoading(false);
          return () => unsubProfileSnap();
        } catch (e) {
          console.error("Failed to sync profile:", e);
          setLoading(false);
        }
      } else {
        setUserInfo(null);
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  return (
    <AuthContext.Provider value={{ user, userInfo, loading, refreshUserInfo }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
