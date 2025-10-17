import React, { useContext } from 'react';
import { View, Image, TouchableOpacity, StyleSheet, Text } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { COLORS, TYPO, SPACING } from '../theme';
import { CartContext } from '../context/CartContext';

export default function Header({ navigation, showCart = true, title }) {
  const { cartItems } = useContext(CartContext) || { cartItems: [] };

  return (
    <View style={styles.container}>
      {/* Drawer toggle */}
      <TouchableOpacity onPress={() => navigation.openDrawer()}>
        <Ionicons name="menu" size={24} color={COLORS.TEXT} />
      </TouchableOpacity>

      {/* Logo */}
      <Image
        source={require('../../assets/pourtoise.png')}
        style={styles.logo}
        resizeMode="contain"
      />

      {/* Optional Title */}
      {title ? <Text style={styles.title}>{title}</Text> : <View style={{ flex: 1 }} />}

      {/* Cart */}
      {showCart ? (
        <TouchableOpacity
          onPress={() => navigation.navigate('Cart')}
          style={{ position: 'relative' }}
        >
          <Ionicons name="cart-outline" size={24} color={COLORS.TEXT} />
          {cartItems.length > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{cartItems.length}</Text>
            </View>
          )}
        </TouchableOpacity>
      ) : (
        <View style={{ width: 24 }} /> // spacer if no cart
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.large,
    backgroundColor: COLORS.BG,
  },
  logo: {
    width: 90,
    height: 32,
  },
  title: {
    fontFamily: TYPO.DISPLAY,
    fontSize: 18,
    color: COLORS.TEXT,
    flex: 1,
    textAlign: 'center',
  },
  badge: {
    position: 'absolute',
    right: -8,
    top: -6,
    backgroundColor: COLORS.ACCENT,
    borderRadius: 10,
    paddingHorizontal: 5,
    paddingVertical: 1,
    minWidth: 18,
    alignItems: 'center',
  },
  badgeText: {
    color: '#fff',
    fontSize: 10,
    fontFamily: TYPO.DISPLAY,
  },
});