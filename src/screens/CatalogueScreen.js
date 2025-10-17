import React, { useContext, useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
  Dimensions,
  TextInput,
  ScrollView,
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { COLORS, TYPO, SPACING } from '../theme';
import Header from '../components/Header';
import { CartContext } from '../context/CartContext';
import { CollectionContext } from '../context/CollectionContext';

const { height } = Dimensions.get('window');

const products = [
  { id: '1', title: 'Black Dress', price: '$120', category: 'Dresses', color: 'Black', image: require('../../assets/sample1.png') },
  { id: '2', title: 'Denim Jacket', price: '$90', category: 'Outerwear', color: 'Blue', image: require('../../assets/sample2.png') },
  { id: '3', title: 'White Sneakers', price: '$150', category: 'Shoes', color: 'White', image: require('../../assets/sample3.png') },
];

export default function CatalogueScreen({ navigation }) {
  const { addToCart } = useContext(CartContext);
  const { addToCollection, removeFromCollection, isInCollection } = useContext(CollectionContext);

  const [query, setQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState(null);

  // Compute filtered products
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchesQuery = p.title.toLowerCase().includes(query.toLowerCase());
      const matchesFilter = activeFilter ? p.category === activeFilter : true;
      return matchesQuery && matchesFilter;
    });
  }, [query, activeFilter]);

  const renderItem = ({ item }) => {
    const inCollection = isInCollection(item.id);

    return (
      <View style={styles.card}>
        <Image source={item.image} style={styles.image} resizeMode="contain" />

        {/* Star button */}
        <TouchableOpacity
          style={styles.starButton}
          onPress={() =>
            inCollection ? removeFromCollection(item.id) : addToCollection(item)
          }
        >
          <Ionicons
            name={inCollection ? 'star' : 'star-outline'}
            size={28}
            color={inCollection ? COLORS.ACCENT : COLORS.MUTED}
          />
        </TouchableOpacity>

        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.price}>{item.price}</Text>

        <TouchableOpacity style={styles.primary} onPress={() => addToCart(item)}>
          <Text style={styles.primaryText}>ADD TO CART</Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Header navigation={navigation} showCart />

      {/* Search bar */}
      <View style={styles.searchBar}>
        <Ionicons name="search" size={20} color={COLORS.MUTED} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search products..."
          placeholderTextColor={COLORS.MUTED}
          value={query}
          onChangeText={setQuery}
        />
      </View>

      {/* Filter chips */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filters}>
        {['Dresses', 'Outerwear', 'Shoes'].map((cat) => (
          <TouchableOpacity
            key={cat}
            style={[
              styles.filterChip,
              activeFilter === cat && styles.filterChipActive,
            ]}
            onPress={() => setActiveFilter(activeFilter === cat ? null : cat)}
          >
            <Text
              style={[
                styles.filterText,
                activeFilter === cat && styles.filterTextActive,
              ]}
            >
              {cat}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Reels-like product list */}
      <FlatList
        data={filteredProducts}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        pagingEnabled
        showsVerticalScrollIndicator={false}
        snapToInterval={height}
        decelerationRate="fast"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.BG },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.SURFACE,
    margin: SPACING.medium,
    borderRadius: 12,
    paddingHorizontal: SPACING.medium,
    paddingVertical: 8,
  },
  searchInput: {
    flex: 1,
    marginLeft: SPACING.small,
    fontFamily: TYPO.UI,
    fontSize: 16,
    color: COLORS.TEXT,
  },
  filters: { paddingHorizontal: SPACING.medium, marginBottom: SPACING.small },
  filterChip: {
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 20,
    backgroundColor: COLORS.SURFACE,
    marginRight: SPACING.small,
  },
  filterChipActive: { backgroundColor: COLORS.TEXT },
  filterText: { fontFamily: TYPO.UI, fontSize: 14, color: COLORS.TEXT },
  filterTextActive: { color: COLORS.BG },
  card: {
    height,
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.large,
  },
  image: { width: '100%', height: '65%', marginBottom: SPACING.large },
  starButton: { position: 'absolute', top: SPACING.large, right: SPACING.large, zIndex: 10 },
  title: { fontFamily: TYPO.DISPLAY, fontSize: 22, color: COLORS.TEXT, marginBottom: SPACING.small },
  price: { fontFamily: TYPO.UI, fontSize: 16, color: COLORS.MUTED, marginBottom: SPACING.large },
  primary: {
    backgroundColor: COLORS.TEXT,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 12,
  },
  primaryText: { color: COLORS.BG, fontFamily: TYPO.DISPLAY, fontSize: 16 },
});