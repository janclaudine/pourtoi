import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { NavigationContainer } from '@react-navigation/native';
import CustomDrawer from '../components/CustomDrawer';

// Import your main tabbed shop flow
import ShopTabs from '../screens/ShopTabs';

// Import other drawer screens
import CartScreen from '../screens/CartScreen';
import CollectionScreen from '../screens/CollectionScreen';
import FaqsScreen from '../screens/FaqsScreen';
import TermsAgreementScreen from '../screens/TermsAgreementScreen';
import PaymentScreen from '../screens/PaymentScreen';

const Drawer = createDrawerNavigator();

export default function DrawerNavigator() {
  return (
    <NavigationContainer>
      <Drawer.Navigator
        drawerContent={props => <CustomDrawer {...props} />}
        screenOptions={{
          headerShown: false,
          drawerType: 'front',
          drawerStyle: { width: 280, backgroundColor: '#fff' },
        }}
      >
        {/* Main Shop flow with swipeable tabs */}
        <Drawer.Screen name="Shop" component={ShopTabs} />

        {/* Other drawer items */}
        <Drawer.Screen name="Cart" component={CartScreen} />
        <Drawer.Screen name="Collection" component={CollectionScreen} />
        <Drawer.Screen name="Faqs" component={FaqsScreen} />
        <Drawer.Screen name="TermsAgreement" component={TermsAgreementScreen} />
        <Drawer.Screen name="Payment" component={PaymentScreen} />
      </Drawer.Navigator>
    </NavigationContainer>
  );
}