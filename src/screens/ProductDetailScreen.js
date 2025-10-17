import React, { useContext } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  Dimensions,
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { COLORS, TYPO, SPACING } from '../theme';
import Header from '../components/Header';
import { CartContext } from '../context/CartContext';
import { CollectionContext } from '../context/CollectionContext';

const { height } = Dimensions.get('window');

export default function ProductDetailScreen({ navigation, route }) {
  const { product } = route.params;
  const { addToCart } = useContext(CartContext);
  const { addToCollection, removeFromCollection, isInCollection } = useContext(CollectionContext);

  const inCollection = isInCollection(product.id);

  return (
    <View style={styles.container}>
      <Header navigation={navigation} showCart />

      <ScrollView contentContainerStyle={styles.content}>
        <Image source={product.image} style={styles.image} resizeMode="contain" />

        {/* Star button */}
        <TouchableOpacity
          style={styles.starButton}
          onPress={() =>
            inCollection ? removeFromCollection(product.id) : addToCollection(product)
          }
        >
          <Ionicons
            name={inCollection ? 'star' : 'star-outline'}
            size={28}
            color={inCollection ? COLORS.ACCENT : COLORS.MUTED}
          />
        </TouchableOpacity>

        <Text style={styles.title}>{product.title}</Text>
        <Text style={styles.price}>{product.price}</Text>

        <TouchableOpacity style={styles.primary} onPress={() => addToCart(product)}>
          <Text style={styles.primaryText}>ADD TO CART</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.BG },
  content: { padding: SPACING.large, alignItems: 'center' },
  image: { width: '100%', height: height * 0.5, marginBottom: SPACING.large },
  starButton: { position: 'absolute', top: SPACING.large, right: SPACING.large, zIndex: 10 },
  title: { fontFamily: TYPO.DISPLAY, fontSize: 24, color: COLORS.TEXT, marginBottom: SPACING.small },
  price: { fontFamily: TYPO.UI, fontSize: 18, color: COLORS.MUTED, marginBottom: SPACING.large },
  primary: {
    backgroundColor: COLORS.TEXT,
    paddingVertical: 14,
    paddingHorizontal: SPACING.large * 2,
    borderRadius: 12,
    alignItems: 'center',
  },
  primaryText: { color: COLORS.BG, fontFamily: TYPO.DISPLAY, fontSize: 16 },
});