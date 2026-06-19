import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signInWithPopup, 
  GoogleAuthProvider, 
  signOut,
  updateProfile,
  User as FirebaseUser
} from 'firebase/auth';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from './firebaseConfig';
import { UserInfo } from '../types';
import { handleFirestoreError, OperationType } from './errorUtils';

const googleProvider = new GoogleAuthProvider();

export async function syncUserProfile(user: FirebaseUser, displayName?: string): Promise<UserInfo> {
  const userPath = `users/${user.uid}`;
  const userRef = doc(db, 'users', user.uid);
  
  let userSnap;
  try {
    userSnap = await getDoc(userRef);
  } catch (err) {
    handleFirestoreError(err, OperationType.GET, userPath);
    throw err;
  }
  
  if (userSnap.exists()) {
    return userSnap.data() as UserInfo;
  } else {
    // New user signup setup
    const newUser: UserInfo = {
      uid: user.uid,
      name: displayName || user.displayName || user.email?.split('@')[0] || 'Planet Explorer',
      email: user.email || '',
      photoURL: user.photoURL || 'https://lh3.googleusercontent.com/aida-public/AB6AXuCY6_n-B0q3xy2F2yI8SvBIzKKAw7yK61h9Ugz7wQwUS2TczJiG2JtKGCAk46fsS6Zqfz7SBGXV_SrvuztJ059BKFm6ZzcNNmFwv8YnzmbFS4zd6zhWZPy1dwtrjFckFS1Q-FAVRZcrcZrdCbGCNfGzoHYVotLjhbFyvE1MTSaArn4A12hmfhdnUsFzvw1anRLDFJpv5MBTM5TqGegn0n7w0L-LgRp6t5RJRr1oqES_dVN5JZjLz8vUMXMEF_S4fyt2WrwGuojInDVe',
      createdAt: new Date().toISOString(),
      score: 45, // Start with a default score or 0. Since 12 is level default, we can give a starting score.
      level: 'Seed', // Seed, Flowers, Trees, Forest, Paradise Island
      streak: 12,
      rank: 242
    };

    try {
      await setDoc(userRef, {
        ...newUser,
        serverCreatedAt: serverTimestamp()
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, userPath);
      throw err;
    }

    return newUser;
  }
}

export async function signUpWithEmail(email: string, password: string, name: string) {
  const credential = await createUserWithEmailAndPassword(auth, email, password);
  await updateProfile(credential.user, { displayName: name });
  return await syncUserProfile(credential.user, name);
}

export async function loginWithEmail(email: string, password: string) {
  const credential = await signInWithEmailAndPassword(auth, email, password);
  return await syncUserProfile(credential.user);
}

export async function loginWithGoogle() {
  const credential = await signInWithPopup(auth, googleProvider);
  return await syncUserProfile(credential.user);
}

export async function logoutUser() {
  await signOut(auth);
}
