import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { COLORS, TYPO, SPACING } from '../theme';
import { sendPasswordResetEmail } from 'firebase/auth';
import { auth } from '../firebaseConfig';

export default function ForgotPasswordScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleReset = async () => {
    if (!email) {
      setMessage('Please enter your email.');
      return;
    }

    const emailRegex = /\S+@\S+\.\S+/;
    if (!emailRegex.test(email)) {
      setMessage('Please enter a valid email address.');
      return;
    }

    try {
      await sendPasswordResetEmail(auth, email);
      setMessage(`If an account exists for ${email}, a reset link has been sent.`);
    } catch (error) {
      console.error(error);
      setMessage('Error sending reset email. Please try again.');
    }
  };

  return (
    <View style={styles.container}>
      {/* Logo */}
      <Image
        source={require('../../assets/pourtoise.png')} // 👈 corrected filename
        style={styles.logo}
        resizeMode="contain"
      />

      {/* Title */}
      <Text style={styles.title}>Reset your password</Text>

      {message ? <Text style={styles.message}>{message}</Text> : null}

      <TextInput
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        placeholder="you@domain.com"
        placeholderTextColor={COLORS.MUTED}
        style={styles.input}
      />

      <TouchableOpacity style={styles.primary} onPress={handleReset}>
        <Text style={styles.primaryText}>Send reset link</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.linkRow} onPress={() => navigation.goBack()}>
        <Text style={styles.linkText}>Back to Login</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: COLORS.BG, 
    padding: SPACING.large, 
    justifyContent: 'center' 
  },
  logo: { 
    width: 160, 
    height: 80, 
    alignSelf: 'center', 
    marginBottom: 20 
  },
  title: { 
    fontFamily: TYPO.DISPLAY, // 👈 pourtoi.ttf
    fontSize: 22, 
    color: COLORS.TEXT, 
    textAlign: 'center', 
    marginBottom: 20 
  },
  message: { 
    fontFamily: TYPO.UI, 
    fontSize: 13, 
    color: COLORS.MUTED, 
    textAlign: 'center', 
    marginBottom: 12 
  },
  input: { 
    backgroundColor: COLORS.SURFACE, 
    paddingHorizontal: 14, 
    paddingVertical: 12, 
    borderRadius: 10, 
    fontFamily: TYPO.UI, 
    color: COLORS.TEXT, 
    marginBottom: SPACING.small 
  },
  primary: { 
    marginTop: SPACING.unit, 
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
  linkRow: { 
    marginTop: 16, 
    alignItems: 'center' 
  },
  linkText: { 
    color: COLORS.ACCENT, 
    fontFamily: TYPO.DISPLAY, // 👈 emphasis font
    fontSize: 14, 
    textDecorationLine: 'underline' 
  },
});