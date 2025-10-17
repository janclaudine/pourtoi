import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { COLORS, TYPO, SPACING } from '../theme';
import Header from '../components/Header';

export default function TermsScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Header navigation={navigation} showCart />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Terms & Conditions</Text>
        <Text style={styles.paragraph}>
          Welcome to Pourtoi. By using this app, you agree to the following
          terms and conditions. These terms govern your use of our services,
          including browsing, purchasing, and interacting with our digital
          fashion try‑on features.
        </Text>
        <Text style={styles.sectionTitle}>1. Use of Service</Text>
        <Text style={styles.paragraph}>
          You agree to use the app only for lawful purposes and in accordance
          with these terms. Unauthorized use, including attempts to reverse
          engineer or misuse our SDK, is strictly prohibited.
        </Text>
        <Text style={styles.sectionTitle}>2. Intellectual Property</Text>
        <Text style={styles.paragraph}>
          All content, branding, and digital garments are the property of
          Pourtoi or our partners. You may not copy, distribute, or modify
          assets without permission.
        </Text>
        <Text style={styles.sectionTitle}>3. Liability</Text>
        <Text style={styles.paragraph}>
          We strive for accuracy in sizing and AR features, but we cannot
          guarantee perfect fit. Pourtoi is not liable for any issues arising
          from reliance on digital try‑on results.
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.BG },
  content: { padding: SPACING.large },
  title: {
    fontFamily: TYPO.DISPLAY,
    fontSize: 24,
    color: COLORS.TEXT,
    marginBottom: SPACING.large,
  },
  sectionTitle: {
    fontFamily: TYPO.DISPLAY,
    fontSize: 18,
    color: COLORS.TEXT,
    marginTop: SPACING.large,
    marginBottom: SPACING.small,
  },
  paragraph: {
    fontFamily: TYPO.UI,
    fontSize: 16,
    color: COLORS.MUTED,
    marginBottom: SPACING.medium,
    lineHeight: 22,
  },
});