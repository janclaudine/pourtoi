// src/screens/SignupScreen.js
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  Platform,
  ActivityIndicator,
} from 'react-native';
import { auth, db, storage } from '../firebaseConfig';
import { COLORS, TYPO, SPACING } from '../theme';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { auth } from '../firebaseConfig';

export default function SignupScreen({ navigation }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const normalizeError = (code) => {
    switch (code) {
      case 'auth/email-already-in-use':
        return 'This email is already registered.';
      case 'auth/invalid-email':
        return 'Please enter a valid email address.';
      case 'auth/weak-password':
        return 'Password must be at least 6 characters.';
      default:
        return 'Something went wrong. Please try again.';
    }
  };

  const handleSignup = async () => {
    if (!name || !email || !password) {
      setError('All fields are required.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    try {
      setLoading(true);
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(userCredential.user, { displayName: name });

      setError('');
      navigation.replace('Main');
    } catch (err) {
      console.error('❌ Signup error:', err);
      setError(normalizeError(err.code));
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      {/* Logo + tagline */}
      <View style={styles.hero}>
        <Image
          source={require('../../assets/pourtoise.png')}
          style={styles.logo}
          resizeMode="contain"
        />
        <Text style={styles.tag}>Join Pourtoi today</Text>
      </View>

      {/* Signup form */}
      <View style={styles.form}>
        {error ? <Text style={styles.error}>{error}</Text> : null}

        <Text style={styles.label}>Full Name</Text>
        <TextInput
          value={name}
          onChangeText={setName}
          placeholder="Your name"
          placeholderTextColor={COLORS.MUTED}
          style={styles.input}
        />

        <Text style={styles.label}>Email</Text>
        <TextInput
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          placeholder="you@domain.com"
          placeholderTextColor={COLORS.MUTED}
          style={styles.input}
        />

        <Text style={styles.label}>Password</Text>
        <TextInput
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          placeholder="••••••••"
          placeholderTextColor={COLORS.MUTED}
          style={styles.input}
        />

        <TouchableOpacity
          style={[styles.primary, loading && { opacity: 0.6 }]}
          onPress={handleSignup}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.primaryText}>Sign up</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity style={styles.linkRow} onPress={() => navigation.goBack()}>
          <Text style={styles.linkText}>Back to login</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.BG,
    paddingHorizontal: SPACING.unit,
    paddingTop: Platform.OS === 'ios' ? 64 : 36,
  },
  hero: {
    alignItems: 'center',
    marginTop: SPACING.large / 2,
  },
  logo: {
    width: 160,
    height: 80,
    marginBottom: 12,
  },
  tag: {
    fontFamily: TYPO.DISPLAY,
    fontSize: 18,
    color: COLORS.TEXT,
    textAlign: 'center',
  },
  form: {
    marginTop: SPACING.large,
  },
  error: {
    color: 'red',
    fontFamily: TYPO.UI,
    marginBottom: SPACING.small,
    textAlign: 'center',
  },
  label: {
    fontFamily: TYPO.UI,
    fontSize: 13,
    color: COLORS.MUTED,
    marginBottom: 6,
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
    marginTop: SPACING.unit,
    backgroundColor: '#000',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  primaryText: {
    color: '#fff',
    fontFamily: TYPO.DISPLAY,
    fontSize: 16,
  },
  linkRow: {
    marginTop: 16,
    alignItems: 'center',
  },
  linkText: {
    color: COLORS.ACCENT,
    fontFamily: TYPO.DISPLAY,
    fontSize: 14,
    textDecorationLine: 'underline',
  },
});