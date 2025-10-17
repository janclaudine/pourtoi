// src/screens/PhoneLoginScreen.js

import React, { useState } from 'react';
import { View, Text, TextInput, Button, Alert, StyleSheet } from 'react-native';
import { auth } from '../firebaseConfig';
import { 
  signInWithPhoneNumber, 
  PhoneAuthProvider, 
  RecaptchaVerifier 
} from 'firebase/auth';

export default function PhoneLoginScreen({ navigation }) {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [verificationId, setVerificationId] = useState(null);
  const [verificationCode, setVerificationCode] = useState('');

  // Initialize reCAPTCHA verifier (needed for web/Expo dev client)
  const setupRecaptcha = () => {
    if (!window.recaptchaVerifier) {
      window.recaptchaVerifier = new RecaptchaVerifier(
        'recaptcha-container',
        { size: 'invisible' },
        auth
      );
    }
    return window.recaptchaVerifier;
  };

  const sendCode = async () => {
    try {
      const appVerifier = setupRecaptcha();
      const confirmation = await signInWithPhoneNumber(auth, phoneNumber, appVerifier);
      setVerificationId(confirmation.verificationId);
      Alert.alert('Code sent to ' + phoneNumber);
    } catch (err) {
      console.error(err);
      Alert.alert('Error sending code', err.message);
    }
  };

  const confirmCode = async () => {
    try {
      const credential = PhoneAuthProvider.credential(verificationId, verificationCode);
      await auth.signInWithCredential(credential);
      Alert.alert('Phone authentication successful!');
      navigation.replace('Main'); // ✅ Navigate to your main screen
    } catch (err) {
      console.error(err);
      Alert.alert('Error verifying code', err.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Phone Login</Text>

      <TextInput
        style={styles.input}
        placeholder="+63 912 345 6789"
        value={phoneNumber}
        onChangeText={setPhoneNumber}
        keyboardType="phone-pad"
      />

      <Button title="Send Code" onPress={sendCode} />

      {verificationId && (
        <>
          <TextInput
            style={styles.input}
            placeholder="Enter verification code"
            value={verificationCode}
            onChangeText={setVerificationCode}
            keyboardType="number-pad"
          />
          <Button title="Confirm Code" onPress={confirmCode} />
        </>
      )}

      {/* Invisible reCAPTCHA container */}
      <View id="recaptcha-container" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 20 },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 10, marginVertical: 10, borderRadius: 5 },
});