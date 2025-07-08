import React, { useEffect, useState } from 'react'
import { AuthContext } from './AuthContext'
import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut, updateProfile } from 'firebase/auth'
import { auth } from '../firebase/firebaseConfig'


const provider = new GoogleAuthProvider();

function AuthProvider({ children }) {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);


  const loginWithEmailAndPassword = (email, password, name) => {
     return createUserWithEmailAndPassword(auth, email, password, name);
  };

  const loginUser = (email, password) =>{
    return signInWithEmailAndPassword(auth, email, password);
  };

   const updateProfilePicture = (photoURL) => {
    return updateProfile(auth.currentUser, photoURL);
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, currentUser => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

   const googleLogin = () => {
    setLoading(true);
    return signInWithPopup(auth, provider)
  }

  const logout = () => {
    setLoading(true);
    return signOut(auth);
  }

    
    const userInformation = {
      loginWithEmailAndPassword,
      loginUser,
      updateProfilePicture,
      user,
      loading,
      logout,
      googleLogin
    }
  return (
    <AuthContext.Provider value={userInformation}>
        {children}
    </AuthContext.Provider>
  )
};

export default AuthProvider