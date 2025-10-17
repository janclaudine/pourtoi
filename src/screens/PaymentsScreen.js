import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image } from 'react-native';
import { COLORS, TYPO, SPACING } from '../theme';

export default function PaymentsScreen() {
  return (
    <ScrollView style={styles.container}>
      <Image source={require('../../assets/pourtoise.png')} style={styles.logo} resizeMode="contain" />
      <Text style={styles.title}>Payment Options</Text>

      <Text style={styles.section}>• Credit / Debit Cards</Text>
      <Text style={styles.section}>• PayPal</Text>
      <Text style={styles.section}>• Mobile Wallets (Apple Pay, Google Pay, GCash, PayMaya)</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.BG, padding: SPACING.large },
  logo: { width: 120, height: 60, alignSelf: 'center', marginBottom: 20 },
  title: { fontFamily: TYPO.DISPLAY, fontSize: 22, marginBottom: 20, color: COLORS.TEXT, textAlign: 'center' },
  section: { fontFamily: TYPO.UI, fontSize: 16, color: COLORS.TEXT, marginBottom: 12 },
});