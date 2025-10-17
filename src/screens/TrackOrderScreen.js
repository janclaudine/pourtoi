import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { COLORS, TYPO, SPACING } from '../theme';
import Header from '../components/Header';

const steps = [
  { key: 'processing', label: 'Processing', icon: 'cube-outline' },
  { key: 'shipped', label: 'Shipped', icon: 'boat-outline' },
  { key: 'out', label: 'Out for Delivery', icon: 'bicycle-outline' },
  { key: 'delivered', label: 'Delivered', icon: 'home-outline' },
];

export default function TrackOrderScreen({ navigation }) {
  // For demo: simulate current step index
  const [currentStep, setCurrentStep] = useState(1); // 0=Processing, 1=Shipped, etc.

  return (
    <View style={styles.container}>
      <Header navigation={navigation} showCart />

      <View style={styles.content}>
        <Text style={styles.title}>Track Your Order</Text>
        <Text style={styles.subtitle}>
          Follow your package as it moves through each stage.
        </Text>

        <View style={styles.progressContainer}>
          {steps.map((step, index) => {
            const isActive = index <= currentStep;
            return (
              <View key={step.key} style={styles.step}>
                <Ionicons
                  name={step.icon}
                  size={28}
                  color={isActive ? COLORS.ACCENT : COLORS.MUTED}
                />
                <Text
                  style={[
                    styles.stepLabel,
                    isActive && styles.stepLabelActive,
                  ]}
                >
                  {step.label}
                </Text>
                {index < steps.length - 1 && (
                  <View
                    style={[
                      styles.connector,
                      isActive && styles.connectorActive,
                    ]}
                  />
                )}
              </View>
            );
          })}
        </View>

        {/* Demo button to advance step */}
        <TouchableOpacity
          style={styles.advanceBtn}
          onPress={() =>
            setCurrentStep((prev) =>
              prev < steps.length - 1 ? prev + 1 : prev
            )
          }
        >
          <Text style={styles.advanceText}>Advance Step (Demo)</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.BG },
  content: { flex: 1, padding: SPACING.large, alignItems: 'center' },
  title: {
    fontFamily: TYPO.DISPLAY,
    fontSize: 22,
    color: COLORS.TEXT,
    marginBottom: SPACING.small,
  },
  subtitle: {
    fontFamily: TYPO.UI,
    fontSize: 16,
    color: COLORS.MUTED,
    marginBottom: SPACING.large,
    textAlign: 'center',
  },
  progressContainer: {
    width: '100%',
    marginVertical: SPACING.large,
  },
  step: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.medium,
  },
  stepLabel: {
    fontFamily: TYPO.UI,
    fontSize: 16,
    color: COLORS.MUTED,
    marginLeft: SPACING.small,
  },
  stepLabelActive: { color: COLORS.TEXT },
  connector: {
    flex: 1,
    height: 2,
    backgroundColor: COLORS.SURFACE,
    marginLeft: SPACING.small,
  },
  connectorActive: { backgroundColor: COLORS.ACCENT },
  advanceBtn: {
    marginTop: SPACING.large,
    backgroundColor: COLORS.TEXT,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 12,
  },
  advanceText: {
    fontFamily: TYPO.DISPLAY,
    fontSize: 16,
    color: COLORS.BG,
  },
});