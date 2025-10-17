import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { COLORS, TYPO, SPACING } from '../theme';
import Header from '../components/Header';

export default function EditorialScreen({ navigation }) {
  return (
    <View style={styles.container}>
      {/* Branded Header (no cart on editorial landing) */}
      <Header navigation={navigation} showCart={false} />

      {/* Hero image */}
      <Image
        source={require('../../assets/editorial-hero.png')}
        style={styles.hero}
        resizeMode="cover"
      />

      {/* Tagline */}
      <Text style={styles.tagline}>ENTER THE FUTURE OF FIT</Text>

      {/* Primary CTA */}
      <TouchableOpacity
        style={styles.primary}
        onPress={() => navigation.navigate('Collections')}
        activeOpacity={0.85}
      >
        <Text style={styles.primaryText}>Explore Collections</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.BG,
    padding: SPACING.large,
  },
  hero: {
    width: '100%',
    height: 400,
    borderRadius: 12,
    marginBottom: SPACING.large,
  },
  tagline: {
    fontFamily: TYPO.DISPLAY,
    fontSize: 24,
    color: COLORS.TEXT,
    textAlign: 'center',
    marginBottom: SPACING.large,
    letterSpacing: 1, // subtle editorial feel
  },
  primary: {
    backgroundColor: COLORS.TEXT, // black from theme
    paddingVertical: SPACING.small + 2,
    borderRadius: 12,
    alignItems: 'center',
  },
  primaryText: {
    color: COLORS.BG,
    fontFamily: TYPO.DISPLAY,
    fontSize: 16,
    letterSpacing: 0.5,
  },
});