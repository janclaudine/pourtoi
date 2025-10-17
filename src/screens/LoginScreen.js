// src/screens/LoginScreen.js
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  ScrollView,
  Alert,
  Platform,
  KeyboardAvoidingView,
} from 'react-native';
import { auth, db, storage } from '../firebaseConfig';
import * as Google from 'expo-auth-session/providers/google';
import { emailLogin, guestLogin, googleLogin } from '../authProviders';
import { COLORS, TYPO, SPACING } from '../theme';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  // ✅ Your actual OAuth client IDs from Google Cloud
  const GOOGLE_CLIENT_IDS = {
    ios: '529442294563-nfclndj9vms321b5biph5tubq85bvncm.apps.googleusercontent.com',
    android: '529442294563-phlfcuuavophveaifvuqrkfhrhvi6qg4.apps.googleusercontent.com',
    web: '529442294563-rbfq9rtgoapmfll0r9hcgupq9p4idqre.apps.googleusercontent.com',
  };

  const [request, response, promptAsync] = Google.useIdTokenAuthRequest({
    clientId:
      Platform.OS === 'ios'
        ? GOOGLE_CLIENT_IDS.ios
        : Platform.OS === 'android'
        ? GOOGLE_CLIENT_IDS.android
        : GOOGLE_CLIENT_IDS.web,
  });

  useEffect(() => {
    if (response?.type === 'success') {
      const { id_token } = response.params;
      googleLogin(id_token)
        .then(() => console.log('✅ Google sign-in success'))
        .catch((err) => setError(err.message));
    }
  }, [response]);

  const handleLogin = async () => {
    try {
      await emailLogin(email, password);
      console.log('✅ Email login success');
    } catch (err) {
      console.error('❌ Email login error:', err);
      setError('Invalid email or password');
    }
  };

  const handleGuestLogin = async () => {
    try {
      console.log('Attempting guest login...');
      await guestLogin();
      console.log('✅ Guest login success');
    } catch (err) {
      console.error('❌ Guest login error:', err);
      setError(err.message);
    }
  };

  return (
    <KeyboardAvoidingView behavior="padding" style={{ flex: 1 }}>
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <Image
          source={require('../../assets/pourtoise.png')}
          style={styles.logo}
          resizeMode="contain"
        />
        <Text style={styles.title}>Welcome back to Pourtoi</Text>

        <View style={styles.form}>
          <TextInput
            value={email}
            onChangeText={setEmail}
            placeholder="Email"
            placeholderTextColor={COLORS.MUTED}
            style={styles.input}
            keyboardType="email-address"
            autoCapitalize="none"
          />
          <TextInput
            value={password}
            onChangeText={setPassword}
            placeholder="Password"
            placeholderTextColor={COLORS.MUTED}
            secureTextEntry
            style={styles.input}
          />

          <TouchableOpacity style={styles.primary} onPress={handleLogin}>
            <Text style={styles.primaryText}>Log in</Text>
          </TouchableOpacity>

          {error ? <Text style={styles.error}>{error}</Text> : null}

          <TouchableOpacity onPress={() => navigation.navigate('ForgotPassword')}>
            <Text style={styles.link}>Forgot password?</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => navigation.navigate('Passwordless')}>
            <Text style={styles.link}>Sign in with email link</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.ghost} onPress={handleGuestLogin}>
            <Text style={styles.ghostText}>Continue as guest</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.oauthButton}
            onPress={() => {
              if (!request) {
                Alert.alert('Google login unavailable', 'Please try again later.');
                return;
              }
              promptAsync();
            }}
          >
            <Text style={styles.oauthText}>Continue with Google</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => navigation.navigate('PhoneLogin')}>
            <Text style={styles.link}>Sign in with Phone</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => navigation.navigate('Signup')}>
            <Text style={styles.link}>Create an account</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: SPACING.large,
    backgroundColor: COLORS.BG,
    flexGrow: 1,
    justifyContent: 'center',
  },
  logo: {
    width: 100,
    height: 100,
    alignSelf: 'center',
    marginBottom: SPACING.medium,
  },
  title: {
    fontFamily: TYPO.DISPLAY,
    fontSize: 24,
    color: COLORS.TEXT,
    textAlign: 'center',
    marginBottom: SPACING.large,
  },
  form: {
    width: '100%',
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
    backgroundColor: '#000',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: SPACING.small,
  },
  primaryText: {
    color: '#fff',
    fontFamily: TYPO.DISPLAY,
    fontSize: 16,
  },
  ghost: {
    marginTop: SPACING.medium,
    paddingVertical: 12,
    alignItems: 'center',
  },
  ghostText: {
    fontFamily: TYPO.UI,
    color: COLORS.MUTED,
  },
  oauthButton: {
    marginTop: SPACING.medium,
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.MUTED,
  },
  oauthText: {
    fontFamily: TYPO.UI,
    fontWeight: '600',
    color: '#000',
  },
  link: {
    marginTop: SPACING.small,
    fontFamily: TYPO.DISPLAY,
    color: COLORS.ACCENT,
    textAlign: 'center',
  },
  error: {
    marginTop: SPACING.small,
    color: 'red',
    textAlign: 'center',
    fontFamily: TYPO.UI,
  },
});