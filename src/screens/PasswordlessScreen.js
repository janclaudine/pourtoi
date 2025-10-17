import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import * as Linking from 'expo-linking';
import { auth } from '../firebaseConfig';
import { sendSignInLinkToEmail, isSignInWithEmailLink, signInWithEmailLink } from 'firebase/auth';
import { COLORS, TYPO, SPACING } from '../theme';

export default function PasswordlessScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState('');

  const actionCodeSettings = {
    url: 'https://pourtoi-app.firebaseapp.com/finishSignIn',
    handleCodeInApp: true,
  };

  const handleSendLink = async () => {
    try {
      await sendSignInLinkToEmail(auth, email, actionCodeSettings);
      setMsg('Check your email for the sign-in link.');
      global.emailForSignIn = email; // store temporarily
    } catch (err) {
      console.error(err);
      setMsg(err.message);
    }
  };

  useEffect(() => {
    const handleUrl = async (url) => {
      if (isSignInWithEmailLink(auth, url)) {
        const storedEmail = global.emailForSignIn || email;
        if (!storedEmail) {
          setMsg('Please re-enter your email.');
          return;
        }
        try {
          await signInWithEmailLink(auth, storedEmail, url);
          setMsg('Signed in successfully.');
          navigation.replace('Main');
        } catch (err) {
          console.error(err);
          setMsg(err.message);
        }
      }
    };

    // Listen for incoming links
    const sub = Linking.addEventListener('url', ({ url }) => handleUrl(url));

    // Handle case when app is opened directly by the link
    (async () => {
      const initialUrl = await Linking.getInitialURL();
      if (initialUrl) handleUrl(initialUrl);
    })();

    return () => sub.remove();
  }, [email]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Passwordless Sign-In</Text>

      <TextInput
        value={email}
        onChangeText={setEmail}
        placeholder="Enter your email"
        placeholderTextColor={COLORS.MUTED}
        style={styles.input}
      />

      <TouchableOpacity style={styles.primary} onPress={handleSendLink}>
        <Text style={styles.primaryText}>Send Sign-In Link</Text>
      </TouchableOpacity>

      {msg ? <Text style={styles.message}>{msg}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    justifyContent: 'center', 
    padding: SPACING.large, 
    backgroundColor: COLORS.BG 
  },
  title: { 
    fontFamily: TYPO.DISPLAY, // 👈 pourtoi.ttf
    fontSize: 22, 
    marginBottom: 20, 
    color: COLORS.TEXT, 
    textAlign: 'center' 
  },
  input: {
    backgroundColor: COLORS.SURFACE,
    paddingHorizontal: 14, 
    paddingVertical: 12,
    borderRadius: 10, 
    fontFamily: TYPO.UI, 
    color: COLORS.TEXT,
    marginBottom: SPACING.small,
  },
  primary: { 
    backgroundColor: '#000', // 👈 black button
    paddingVertical: 14, 
    borderRadius: 12, 
    alignItems: 'center' 
  },
  primaryText: { 
    color: '#fff', 
    fontFamily: TYPO.DISPLAY, // 👈 emphasis font
    fontSize: 16 
  },
  message: { 
    marginTop: 20, 
    fontFamily: TYPO.UI, 
    color: COLORS.MUTED, 
    textAlign: 'center' 
  },
});