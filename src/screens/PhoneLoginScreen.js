import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
} from 'react-native';
import { FirebaseRecaptchaVerifierModal } from 'expo-firebase-recaptcha';
import { auth } from '../firebaseConfig';
import { phoneLogin } from '../authProviders';
import { COLORS, TYPO, SPACING } from '../theme';

export default function PhoneLoginScreen({ navigation }) {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [verificationId, setVerificationId] = useState(null);
  const [code, setCode] = useState('');
  const recaptchaVerifier = useRef(null);
  const [confirmation, setConfirmation] = useState(null);

  const sendVerification = async () => {
    try {
      const confirmationResult = await phoneLogin(
        phoneNumber,
        recaptchaVerifier.current
      );
      setConfirmation(confirmationResult);
      setVerificationId(confirmationResult.verificationId);
    } catch (err) {
      console.error('SMS error:', err);
    }
  };

  const confirmCode = async () => {
    try {
      await confirmation.confirm(code);
      console.log('✅ Phone sign-in success');
      navigation.replace('Main');
    } catch (err) {
      console.error('❌ Code confirmation error:', err);
    }
  };

  return (
    <View style={styles.container}>
      <FirebaseRecaptchaVerifierModal
        ref={recaptchaVerifier}
        firebaseConfig={auth.app.options}
      />

      {/* Logo + Title */}
      <Image
        source={require('../../assets/pourtoise.png')}
        style={styles.logo}
        resizeMode="contain"
      />
      <Text style={styles.title}>Sign in with Phone</Text>

      {!verificationId ? (
        <>
          <TextInput
            placeholder="+63 912 345 6789"
            value={phoneNumber}
            onChangeText={setPhoneNumber}
            style={styles.input}
            placeholderTextColor={COLORS.MUTED}
            keyboardType="phone-pad"
          />
          <TouchableOpacity onPress={sendVerification} style={styles.primary}>
            <Text style={styles.primaryText}>Send Code</Text>
          </TouchableOpacity>
        </>
      ) : (
        <>
          <TextInput
            placeholder="Enter verification code"
            value={code}
            onChangeText={setCode}
            style={styles.input}
            placeholderTextColor={COLORS.MUTED}
            keyboardType="number-pad"
          />
          <TouchableOpacity onPress={confirmCode} style={styles.primary}>
            <Text style={styles.primaryText}>Confirm Code</Text>
          </TouchableOpacity>
        </>
      )}

      {/* Back to Login link */}
      <TouchableOpacity style={styles.linkRow} onPress={() => navigation.goBack()}>
        <Text style={styles.linkText}>Back to Login</Text>
      </TouchableOpacity>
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
  logo: { 
    width: 100, 
    height: 100, 
    alignSelf: 'center', 
    marginBottom: 20 
  },
  title: {
    fontFamily: TYPO.DISPLAY, // 👈 pourtoi.ttf
    fontSize: 22,
    marginBottom: 20,
    color: COLORS.TEXT,
    textAlign: 'center',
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
    alignItems: 'center',
    marginTop: SPACING.small,
  },
  primaryText: {
    color: '#fff',
    fontFamily: TYPO.DISPLAY, // 👈 emphasis font
    fontSize: 16,
  },
  linkRow: {
    marginTop: 16,
    alignItems: 'center',
  },
  linkText: {
    color: COLORS.ACCENT,
    fontFamily: TYPO.DISPLAY, // 👈 emphasis font
    fontSize: 14,
    textDecorationLine: 'underline',
  },
});