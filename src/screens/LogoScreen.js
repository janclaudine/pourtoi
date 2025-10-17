import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import * as Animatable from 'react-native-animatable';
import { COLORS, SPACING } from '../theme';

export default function LogoScreen({ navigation }) {
  return (
    <View style={styles.container}>
      {/* Animated Logo */}
      <Animatable.Image
        animation="zoomIn"
        duration={2000}
        source={require('../../assets/pourtoise.png')}
        style={styles.logo}
        resizeMode="contain"
      />

      {/* Tagline */}
      <Text style={styles.title}>ENTER TO FUTURE</Text>

      {/* CTA Button */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.replace('Login')}
      >
        <Text style={styles.buttonText}>Go</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.BG,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING.large,
  },
  logo: {
    width: 220,
    height: 220,
    marginBottom: SPACING.large,
  },
  title: {
    fontFamily: 'Pourtoi', // 👈 use your custom font
    fontSize: 28,
    color: COLORS.TEXT,
    letterSpacing: 2,
    textAlign: 'center',
    marginBottom: SPACING.large,
  },
  button: {
    borderWidth: 1,
    borderColor: COLORS.TEXT,
    borderRadius: 50,
    paddingVertical: 12,
    paddingHorizontal: 40,
  },
  buttonText: {
    fontFamily: 'Pourtoi', // 👈 emphasis font for CTA too
    fontSize: 18,
    color: COLORS.TEXT,
    textTransform: 'uppercase',
  },
});