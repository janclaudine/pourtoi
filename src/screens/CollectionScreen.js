import React, { useContext } from 'react';
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity } from 'react-native';
import { COLORS, TYPO, SPACING } from '../theme';
import Header from '../components/Header';
import { CollectionContext } from '../context/CollectionContext';

export default function CollectionScreen({ navigation }) {
  const { collection, removeFromCollection } = useContext(CollectionContext);

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Image source={item.image} style={styles.image} resizeMode="contain" />
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.price}>{item.price}</Text>
      <TouchableOpacity
        style={styles.remove}
        onPress={() => removeFromCollection(item.id)}
      >
        <Text style={styles.removeText}>REMOVE</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <Header navigation={navigation} showCart />

      {collection.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyText}>Your Collection is empty</Text>
        </View>
      ) : (
        <FlatList
          data={collection}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.BG },
  list: { padding: SPACING.large },
  card: {
    marginBottom: SPACING.large * 2,
    alignItems: 'center',
  },
  image: {
    width: '100%',
    height: 300,
    marginBottom: SPACING.large,
  },
  title: {
    fontFamily: TYPO.DISPLAY,
    fontSize: 20,
    color: COLORS.TEXT,
    textAlign: 'center',
    marginBottom: SPACING.small,
  },
  price: {
    fontFamily: TYPO.UI,
    fontSize: 16,
    color: COLORS.MUTED,
    marginBottom: SPACING.small,
  },
  remove: {
    backgroundColor: COLORS.SURFACE,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 12,
    marginTop: SPACING.small,
  },
  removeText: {
    fontFamily: TYPO.DISPLAY,
    fontSize: 14,
    color: COLORS.TEXT,
  },
  empty: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.large,
  },
  emptyText: {
    fontFamily: TYPO.DISPLAY,
    fontSize: 18,
    color: COLORS.MUTED,
    textAlign: 'center',
  },
});