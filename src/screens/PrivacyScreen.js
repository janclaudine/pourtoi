import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { COLORS, TYPO, SPACING } from '../theme';
import Header from '../components/Header';

export default function PrivacyScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Header navigation={navigation} showCart />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Privacy Policy</Text>
        <Text style={styles.paragraph}>
          At Pourtoi, we respect your privacy. This policy explains how we
          collect, use, and protect your personal information when you use our
          app and services.
        </Text>
        <Text style={styles.sectionTitle}>1. Data Collection</Text>
        <Text style={styles.paragraph}>
          We collect only the data necessary to provide our services, such as
          account details, preferences, and optional measurement information.
          We do not sell your data to third parties.
        </Text>
        <Text style={styles.sectionTitle}>2. Data Usage</Text>
        <Text style={styles.paragraph}>
          Your data is used to personalize your experience, improve sizing
          accuracy, and enable features like AR try‑on. We may also use
          anonymized data for research and product improvement.
        </Text>
        <Text style={styles.sectionTitle}>3. Security</Text>
        <Text style={styles.paragraph}>
          We implement encryption, secure storage, and strict access controls
          to protect your information. However, no system is completely secure,
          and we encourage safe practices when using our app.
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