import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image } from 'react-native';
import { COLORS, TYPO, SPACING } from '../theme';

export default function SecurityScreen() {
  return (
    <ScrollView style={styles.container}>
      {/* Logo */}
      <Image
        source={require('../../assets/pourtoise.png')}
        style={styles.logo}
        resizeMode="contain"
      />

      {/* Title */}
      <Text style={styles.title}>Security & Legal</Text>

      {/* Content */}
      <Text style={styles.section}>• Secure user data handling and encryption</Text>
      <Text style={styles.section}>• Terms and Conditions agreement during sign-up</Text>
      <Text style={styles.section}>• Privacy Policy and data usage transparency</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.BG, padding: SPACING.large },
  logo: { width: 120, height: 60, alignSelf: 'center', marginBottom: 20 },
  title: { fontFamily: TYPO.DISPLAY, fontSize: 22, marginBottom: 20, color: COLORS.TEXT, textAlign: 'center' },
  section: { fontFamily: TYPO.UI, fontSize: 16, color: COLORS.TEXT, marginBottom: 12 },
});