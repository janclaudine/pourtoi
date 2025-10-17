// src/screens/ShippingAddressScreen.js
import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, db } from '../firebaseConfig';
import { COLORS, TYPO, SPACING } from '../theme';
import Header from '../components/Header';

export default function ShippingAddressScreen({ navigation }) {
  const user = auth.currentUser;
  const [name, setName] = useState('');
  const [line1, setLine1] = useState('');
  const [line2, setLine2] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [country, setCountry] = useState('PH');

  useEffect(() => {
    const load = async () => {
      if (!user) return;
      const ref = doc(db, 'users', user.uid);
      const snap = await getDoc(ref);
      const data = snap.exists() ? snap.data() : {};
      const a = data.shippingAddress || {};
      setName(a.name || user.displayName || '');
      setLine1(a.line1 || '');
      setLine2(a.line2 || '');
      setCity(a.city || '');
      setState(a.state || '');
      setPostalCode(a.postalCode || '');
      setCountry(a.country || 'PH');
    };
    load();
  }, [user]);

  const saveAndContinue = async () => {
    try {
      await setDoc(
        doc(db, 'users', user.uid),
        {
          shippingAddress: { name, line1, line2, city, state, postalCode, country },
        },
        { merge: true }
      );
      navigation.navigate('Checkout'); // proceed to payment sheet
    } catch (e) {
      Alert.alert('Save failed', e.message);
    }
  };

  return (
    <View style={styles.container}>
      <Header navigation={navigation} showCart />
      <View style={styles.content}>
        <Text style={styles.title}>Shipping address</Text>
        <TextInput style={styles.input} value={name} onChangeText={setName} placeholder="Full name" placeholderTextColor={COLORS.MUTED} />
        <TextInput style={styles.input} value={line1} onChangeText={setLine1} placeholder="Address line 1" placeholderTextColor={COLORS.MUTED} />
        <TextInput style={styles.input} value={line2} onChangeText={setLine2} placeholder="Address line 2 (optional)" placeholderTextColor={COLORS.MUTED} />
        <TextInput style={styles.input} value={city} onChangeText={setCity} placeholder="City" placeholderTextColor={COLORS.MUTED} />
        <TextInput style={styles.input} value={state} onChangeText={setState} placeholder="State/Province" placeholderTextColor={COLORS.MUTED} />
        <TextInput style={styles.input} value={postalCode} onChangeText={setPostalCode} placeholder="Postal code" placeholderTextColor={COLORS.MUTED} keyboardType="number-pad" />
        <TextInput style={styles.input} value={country} onChangeText={setCountry} placeholder="Country code (e.g. PH)" placeholderTextColor={COLORS.MUTED} autoCapitalize="characters" />

        <TouchableOpacity style={styles.primary} onPress={saveAndContinue}>
          <Text style={styles.primaryText}>Continue to checkout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.BG },
  content: { flex: 1, padding: SPACING.large },
  title: { fontFamily: TYPO.DISPLAY, fontSize: 22, color: COLORS.TEXT, marginBottom: SPACING.large },
  input: {
    borderBottomWidth: 1, borderBottomColor: COLORS.SURFACE,
    fontFamily: TYPO.UI, fontSize: 16, color: COLORS.TEXT,
    paddingVertical: 8, marginBottom: SPACING.large,
  },
  primary: { backgroundColor: COLORS.TEXT, paddingVertical: 12, borderRadius: 12, alignItems: 'center' },
  primaryText: { fontFamily: TYPO.DISPLAY, fontSize: 16, color: COLORS.BG },
});