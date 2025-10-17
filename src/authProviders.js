// src/authProviders.js
import { auth } from './firebaseConfig';
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendSignInLinkToEmail,
  isSignInWithEmailLink,
  signInWithEmailLink,
  signInAnonymously,
  signInWithPhoneNumber,
  GoogleAuthProvider,
  signInWithCredential,
} from 'firebase/auth';

/* Email/Password */
export const emailSignup = (email, password) =>
  createUserWithEmailAndPassword(auth, email, password);

export const emailLogin = (email, password) =>
  signInWithEmailAndPassword(auth, email, password);

/* Passwordless (Magic Link) */
export const sendMagicLink = async (email) => {
  const actionCodeSettings = {
    url: 'https://pourtoi-app.firebaseapp.com/finishSignIn',
    handleCodeInApp: true,
  };
  return sendSignInLinkToEmail(auth, email, actionCodeSettings);
};

export const completeMagicLink = async (email, link) => {
  if (isSignInWithEmailLink(auth, link)) {
    return signInWithEmailLink(auth, email, link);
  }
  throw new Error('Invalid sign-in link');
};

/* Guest */
export const guestLogin = () => signInAnonymously(auth);

/* Phone */
export const phoneLogin = (phoneNumber, appVerifier) =>
  signInWithPhoneNumber(auth, phoneNumber, appVerifier);

/* Google */
export const googleLogin = (idToken, accessToken) => {
  const credential = GoogleAuthProvider.credential(idToken, accessToken);
  return signInWithCredential(auth, credential);
};