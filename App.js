import React, { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator, TransitionPresets } from '@react-navigation/stack';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { onAuthStateChanged } from 'firebase/auth';
import { useFonts } from 'expo-font';

import { auth } from './src/firebaseConfig';
import { COLORS, TYPO } from './src/theme';
import { FEATURES } from './src/config';

// Context
import { CartProvider } from './src/context/CartContext';

// Screens
import LoginScreen from './src/screens/LoginScreen';
import SignupScreen from './src/screens/SignupScreen';
import ShopTabs from './src/screens/ShopTabs';
import CollectionScreen from './src/screens/CollectionScreen';
import CartScreen from './src/screens/CartScreen';
import OrdersScreen from './src/screens/OrdersScreen';
import TrackOrderScreen from './src/screens/TrackOrderScreen';
import FAQScreen from './src/screens/FAQScreen';
import CustomerServiceScreen from './src/screens/CustomerServiceScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import ARViewer from './src/screens/ARViewer';
import TermsScreen from './src/screens/TermsScreen';
import PrivacyScreen from './src/screens/PrivacyScreen';
import StoriesScreen from './src/screens/StoriesScreen';
import ShippingAddressScreen from './src/screens/ShippingAddressScreen';
import CheckoutScreen from './src/screens/CheckoutScreen';

// Drawer
import CustomDrawer from './src/components/CustomDrawer';

const Stack = createStackNavigator();
const Drawer = createDrawerNavigator();

function ShopStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        ...TransitionPresets.FadeFromBottomAndroid,
      }}
    >
      <Stack.Screen name="ShopTabs" component={ShopTabs} />
      <Stack.Screen name="ShippingAddress" component={ShippingAddressScreen} />
      <Stack.Screen name="Checkout" component={CheckoutScreen} />
    </Stack.Navigator>
  );
}

function MainDrawer() {
  return (
    <Drawer.Navigator
      drawerContent={(props) => <CustomDrawer {...props} />}
      screenOptions={{
        headerShown: false,
        drawerStyle: { backgroundColor: COLORS.BG, width: 280 },
        drawerLabelStyle: { fontFamily: TYPO.DISPLAY, fontSize: 16 },
      }}
    >
      {/* Core */}
      <Drawer.Screen name="Home" component={ShopStack} />
      <Drawer.Screen name="My Collection" component={CollectionScreen} />
      <Drawer.Screen name="Cart" component={CartScreen} />
      <Drawer.Screen name="Orders" component={OrdersScreen} />
      <Drawer.Screen name="Track Order" component={TrackOrderScreen} />

      {/* Editorial */}
      <Drawer.Screen name="Stories" component={StoriesScreen} />

      {/* Support */}
      <Drawer.Screen name="FAQ" component={FAQScreen} />
      <Drawer.Screen name="Customer Service" component={CustomerServiceScreen} />

      {/* Account */}
      <Drawer.Screen name="Profile" component={ProfileScreen} />

      {/* Conditional AR */}
      {FEATURES.ENABLE_AR && (
        <Drawer.Screen name="ARViewer" component={ARViewer} />
      )}

      {/* Legal */}
      <Drawer.Screen name="Terms" component={TermsScreen} />
      <Drawer.Screen name="Privacy" component={PrivacyScreen} />
    </Drawer.Navigator>
  );
}

function AuthStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        ...TransitionPresets.SlideFromRightIOS,
      }}
    >
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Signup" component={SignupScreen} />
    </Stack.Navigator>
  );
}

export default function App() {
  const [initializing, setInitializing] = useState(true);
  const [user, setUser] = useState(null);

  const [fontsLoaded] = useFonts({
    Pourtoi: require('./assets/fonts/pourtoi.ttf'),
  });

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      console.log('🔐 Auth state changed:', u?.uid || 'No user');
      setUser(u || null);
      if (initializing) setInitializing(false);
    });
    return () => unsub();
  }, [initializing]);

  if (initializing || !fontsLoaded) {
    return (
      <View
        style={{
          flex: 1,
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: COLORS.BG,
        }}
      >
        <ActivityIndicator size="large" color={COLORS.TEXT} />
      </View>
    );
  }

  return (
    <CartProvider>
      <NavigationContainer>
        {user ? <MainDrawer /> : <AuthStack />}
      </NavigationContainer>
    </CartProvider>
  );
}