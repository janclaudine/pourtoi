import * as React from 'react';
import { View, StyleSheet, useWindowDimensions } from 'react-native';
import { TabView, SceneMap, TabBar } from 'react-native-tab-view';
import Header from '../components/Header';

// Import your actual screen components
import EditorialScreen from './EditorialScreen';
import CollectionsScreen from './CollectionsScreen';
import CatalogueScreen from './CatalogueScreen';
import ProductDetailScreen from './ProductDetailScreen';

export default function ShopTabs({ navigation }) {
  const layout = useWindowDimensions();
  const [index, setIndex] = React.useState(0);
  const [routes] = React.useState([
    { key: 'editorial', title: 'Editorial' },
    { key: 'collections', title: 'Collections' },
    { key: 'catalogue', title: 'Catalogue' },
    { key: 'product', title: 'Product' },
  ]);

  // Map each route key to your real screen component
  const renderScene = SceneMap({
    editorial: EditorialScreen,
    collections: CollectionsScreen,
    catalogue: CatalogueScreen,
    product: ProductDetailScreen,
  });

  return (
    <View style={{ flex: 1 }}>
      {/* Branded Header with drawer + cart */}
      <Header navigation={navigation} />

      {/* Swipeable TabView */}
      <TabView
        navigationState={{ index, routes }}
        renderScene={renderScene}
        onIndexChange={setIndex}
        initialLayout={{ width: layout.width }}
        renderTabBar={props => (
          <TabBar
            {...props}
            indicatorStyle={{ backgroundColor: '#000', height: 2 }} // brand accent underline
            style={{ backgroundColor: '#fff', elevation: 0, shadowOpacity: 0 }}
            labelStyle={{
              fontFamily: 'YourCustomFont-Bold',
              fontSize: 14,
              color: '#000',
              textTransform: 'none', // keep titles as-is
            }}
            activeColor="#000"
            inactiveColor="#888"
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  scene: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});