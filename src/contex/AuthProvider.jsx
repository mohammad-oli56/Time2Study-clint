import React, { useEffect, useState } from 'react';
import { AuthContext } from './AuthContex';
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut
} from 'firebase/auth';
import { auth } from '../Firebase/Firebase.init';

const provider = new GoogleAuthProvider();

const AuthProvider = ({ children }) => {
  const [userprofile, setUserprofile] = useState(null);
  const [loading, setLoading] = useState(true); // ✅ fixed typo
  const [books, setBooks] = useState([]); // ⚠️ only needed if you use them globally
  const [myevents, setMyevents] = useState([]);

  // Sign Up with Email
  const signup = (email, password) => createUserWithEmailAndPassword(auth, email, password);

  // Google Sign In
  const google = () => signInWithPopup(auth, provider);

  // Login with Email/Password
  const uselogin = (email, password) => signInWithEmailAndPassword(auth, email, password);

  // Logout
  const handelLogout = () => {
    signOut(auth)
      .then(() => {
        console.log("User logged out");
        // Optional: toast.success("Logged out successfully");
      })
      .catch((error) => {
        console.error("Logout error:", error);
      });
  };

  // Forgot Password
  const handelForgetpass = (email) => {
    return sendPasswordResetEmail(auth, email);
  };

  // Track Auth State
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUserprofile(user);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // Context Value
  const authinfo = {
    signup,
    userprofile,
    loading,
    handelLogout,
    google,
    uselogin,
    handelForgetpass,
    setBooks,
    books,
    setMyevents,
    myevents
  };

  return (
    <AuthContext.Provider value={authinfo}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
