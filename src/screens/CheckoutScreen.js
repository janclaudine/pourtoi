import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '../firebaseConfig';
import { COLORS, TYPO, SPACING } from '../theme';
import Header from '../components/Header';
import { initPaymentSheet, presentPaymentSheet } from '@stripe/stripe-react-native';

export default function CheckoutScreen({ navigation }) {
  const user = auth.currentUser;
  const [loading, setLoading] = useState(true);
  const [sheetReady, setSheetReady] = useState(false);
  const [shipping, setShipping] = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        const ref = doc(db, 'users', user.uid);
        const snap = await getDoc(ref);
        const data = snap.exists() ? snap.data() : {};
        const address = data.shippingAddress;
        if (!address) {
          Alert.alert('Missing address', 'Please add a shipping address first.');
          navigation.replace('ShippingAddress');
          return;
        }
        setShipping(address);

        // 🔑 Update this URL to your backend (localhost for simulator, LAN IP for device)
        const resp = await fetch('http://localhost:4242/payment-sheet', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            customerId: user.uid,
            shipping: address,
          }),
        });
        const { paymentIntent, ephemeralKey, customer, publishableKey, merchantDisplayName } = await resp.json();

        const init = await initPaymentSheet({
          merchantDisplayName: merchantDisplayName || 'Pourtoi',
          customerId: customer,
          customerEphemeralKeySecret: ephemeralKey,
          paymentIntentClientSecret: paymentIntent,
          allowsDelayedPaymentMethods: true,
          defaultBillingDetails: {
            name: address.name,
            address: {
              city: address.city,
              country: address.country,
              line1: address.line1,
              line2: address.line2,
              postalCode: address.postalCode,
              state: address.state,
            },
          },
          appearance: {
            colors: {
              primary: '#000000',
              background: '#ffffff',
              componentBackground: '#ffffff',
              primaryText: '#000000',
              secondaryText: '#666666',
            },
            shapes: { borderRadius: 12 },
          },
        });

        if (init.error) {
          Alert.alert('Stripe init error', init.error.message);
          setLoading(false);
          return;
        }

        setSheetReady(true);
        setLoading(false);
      } catch (e) {
        Alert.alert('Checkout error', e.message);
        setLoading(false);
      }
    };
    load();
  }, [navigation, user]);

  const openPaymentSheet = async () => {
    const { error } = await presentPaymentSheet();
    if (error) {
      Alert.alert(`Payment failed`, error.message);
    } else {
      await setDoc(doc(db, 'orders', `${user.uid}-${Date.now()}`), {
        uid: user.uid,
        status: 'paid',
        shipping,
        createdAt: serverTimestamp(),
      });
      Alert.alert('Success', 'Your order is confirmed.');
      navigation.replace('Orders');
    }
  };

  return (
    <View style={styles.container}>
      <Header navigation={navigation} showCart />
      <View style={styles.content}>
        <Text style={styles.title}>Checkout</Text>
        {!loading && shipping && (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Shipping to</Text>
            <Text style={styles.body}>{shipping.name}</Text>
            <Text style={styles.body}>{shipping.line1}</Text>
            {shipping.line2 ? <Text style={styles.body}>{shipping.line2}</Text> : null}
            <Text style={styles.body}>{shipping.city}, {shipping.state} {shipping.postalCode}</Text>
            <Text style={styles.body}>{shipping.country}</Text>
          </View>
        )}

        {loading ? (
          <ActivityIndicator size="large" color={COLORS.TEXT} />
        ) : (
          <TouchableOpacity
            style={[styles.primary, !sheetReady && { opacity: 0.6 }]}
            onPress={openPaymentSheet}
            disabled={!sheetReady}
          >
            <Text style={styles.primaryText}>Pay now</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.BG },
  content: { flex: 1, padding: SPACING.large },
  title: { fontFamily: TYPO.DISPLAY, fontSize: 22, color: COLORS.TEXT, marginBottom: SPACING.large },
  card: { backgroundColor: COLORS.SURFACE, borderRadius: 12, padding: SPACING.large, marginBottom: SPACING.large },
  cardTitle: { fontFamily: TYPO.DISPLAY, fontSize: 16, color: COLORS.TEXT, marginBottom: SPACING.small },
  body: { fontFamily: TYPO.UI, fontSize: 14, color: COLORS.TEXT, marginBottom: 2 },
  primary: { backgroundColor: COLORS.TEXT, paddingVertical: 12, borderRadius: 12, alignItems: 'center' },
  primaryText: { fontFamily: TYPO.DISPLAY, fontSize: 16, color: COLORS.BG },
});