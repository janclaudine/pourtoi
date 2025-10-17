import React, { useContext } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { CartContext } from '../context/CartContext';
import { COLORS, TYPO, SPACING } from '../theme';
import Header from '../components/Header';

export default function CartScreen({ navigation }) {
  const { cart, removeFromCart, clearCart } = useContext(CartContext);

  const total = cart.reduce((sum, item) => {
    const price = parseFloat(item.price.replace(/[^0-9.]/g, '')) || 0;
    return sum + price;
  }, 0);

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Image source={item.image} style={styles.image} resizeMode="contain" />
      <View style={styles.info}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.price}>{item.price}</Text>
        <TouchableOpacity
          style={styles.removeBtn}
          onPress={() => removeFromCart(item.id)}
        >
          <Ionicons name="trash-outline" size={18} color={COLORS.MUTED} />
          <Text style={styles.removeText}>Remove</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Header navigation={navigation} showCart />

      {cart.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyTitle}>Your cart is empty</Text>
          <Text style={styles.emptySubtitle}>
            Add items to your cart to begin checkout.
          </Text>
        </View>
      ) : (
        <>
          <FlatList
            data={cart}
            renderItem={renderItem}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.list}
          />

          <View style={styles.footer}>
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalValue}>${total.toFixed(2)}</Text>
            </View>

            <TouchableOpacity
              style={styles.checkoutBtn}
              onPress={() => navigation.navigate('ShippingAddress')}
            >
              <Text style={styles.checkoutText}>Checkout</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.clearBtn} onPress={clearCart}>
              <Text style={styles.clearText}>Clear Cart</Text>
            </TouchableOpacity>
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.BG },
  list: { padding: SPACING.large },
  card: {
    flexDirection: 'row',
    backgroundColor: COLORS.SURFACE,
    borderRadius: 12,
    marginBottom: SPACING.large,
    padding: SPACING.medium,
    alignItems: 'center',
  },
  image: { width: 80, height: 80, marginRight: SPACING.medium },
  info: { flex: 1 },
  title: { fontFamily: TYPO.DISPLAY, fontSize: 16, color: COLORS.TEXT },
  price: { fontFamily: TYPO.UI, fontSize: 14, color: COLORS.MUTED, marginBottom: 6 },
  removeBtn: { flexDirection: 'row', alignItems: 'center' },
  removeText: { fontFamily: TYPO.UI, fontSize: 14, color: COLORS.MUTED, marginLeft: 4 },
  empty: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: SPACING.large },
  emptyTitle: { fontFamily: TYPO.DISPLAY, fontSize: 20, color: COLORS.TEXT, marginBottom: SPACING.small },
  emptySubtitle: { fontFamily: TYPO.UI, fontSize: 14, color: COLORS.MUTED, textAlign: 'center' },
  footer: { padding: SPACING.large, borderTopWidth: 1, borderTopColor: COLORS.SURFACE },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: SPACING.large },
  totalLabel: { fontFamily: TYPO.DISPLAY, fontSize: 18, color: COLORS.TEXT },
  totalValue: { fontFamily: TYPO.DISPLAY, fontSize: 18, color: COLORS.TEXT },
  checkoutBtn: { backgroundColor: COLORS.TEXT, paddingVertical: 14, borderRadius: 12, alignItems: 'center', marginBottom: SPACING.medium },
  checkoutText: { fontFamily: TYPO.DISPLAY, fontSize: 16, color: COLORS.BG },
  clearBtn: { alignItems: 'center' },
  clearText: { fontFamily: TYPO.UI, fontSize: 14, color: COLORS.MUTED },
});