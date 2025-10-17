import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  // Load cart from storage on mount
  useEffect(() => {
    const loadCart = async () => {
      try {
        const stored = await AsyncStorage.getItem('@cart');
        if (stored) {
          setCart(JSON.parse(stored));
        }
      } catch (e) {
        console.log('Failed to load cart', e);
      }
    };
    loadCart();
  }, []);

  // Persist cart whenever it changes
  useEffect(() => {
    const saveCart = async () => {
      try {
        await AsyncStorage.setItem('@cart', JSON.stringify(cart));
      } catch (e) {
        console.log('Failed to save cart', e);
      }
    };
    saveCart();
  }, [cart]);

  const addToCart = (item) => {
    setCart((prev) => {
      // Prevent duplicates: if item already exists, ignore
      if (prev.find((i) => i.id === item.id)) return prev;
      return [...prev, item];
    });
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((i) => i.id !== id));
  };

  const clearCart = () => {
    setCart([]);
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart }}>
      {children}
    </CartContext.Provider>
  );
};