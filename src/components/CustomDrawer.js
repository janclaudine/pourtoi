import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, Alert } from 'react-native';
import { DrawerContentScrollView, DrawerItemList } from '@react-navigation/drawer';
import Ionicons from '@expo/vector-icons/Ionicons';
import { signOut } from 'firebase/auth';
import { auth } from '../firebaseConfig';
import { COLORS, TYPO, SPACING } from '../theme';

export default function CustomDrawer(props) {
  const user = auth.currentUser;

  const confirmLogout = () => {
    Alert.alert(
      'Confirm Logout',
      'Are you sure you want to log out?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: async () => {
            try {
              await signOut(auth);
            } catch (error) {
              Alert.alert('Logout Failed', error.message);
            }
          },
        },
      ],
      { cancelable: true }
    );
  };

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.BG }}>
      <DrawerContentScrollView {...props} contentContainerStyle={{ flexGrow: 1 }}>
        {/* Profile masthead */}
        <TouchableOpacity
          style={styles.masthead}
          onPress={() => props.navigation.navigate('Profile')}
        >
          <Image
            source={
              user?.photoURL
                ? { uri: user.photoURL }
                : require('../../assets/avatar-placeholder.png')
            }
            style={styles.avatar}
          />
          <Text style={styles.name}>{user?.displayName || 'Guest User'}</Text>
          <Text style={styles.email}>{user?.email || 'No email'}</Text>
        </TouchableOpacity>

        {/* Drawer items */}
        <DrawerItemList {...props} />
      </DrawerContentScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.footerItem}
          onPress={() => props.navigation.navigate('Terms')}
        >
          <Ionicons name="document-text-outline" size={20} color={COLORS.MUTED} />
          <Text style={styles.footerText}>Terms & Conditions</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.footerItem}
          onPress={() => props.navigation.navigate('Privacy')}
        >
          <Ionicons name="shield-checkmark-outline" size={20} color={COLORS.MUTED} />
          <Text style={styles.footerText}>Privacy Policy</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.footerItem} onPress={confirmLogout}>
          <Ionicons name="log-out-outline" size={20} color={COLORS.MUTED} />
          <Text style={styles.footerText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  masthead: {
    padding: SPACING.large,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.SURFACE,
  },
  avatar: { width: 72, height: 72, borderRadius: 36, marginBottom: SPACING.small },
  name: { fontFamily: TYPO.DISPLAY, fontSize: 16, color: COLORS.TEXT },
  email: { fontFamily: TYPO.UI, fontSize: 14, color: COLORS.MUTED },
  footer: {
    borderTopWidth: 1,
    borderTopColor: COLORS.SURFACE,
    paddingVertical: SPACING.medium,
  },
  footerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.small,
    paddingHorizontal: SPACING.large,
  },
  footerText: {
    fontFamily: TYPO.UI,
    fontSize: 14,
    color: COLORS.MUTED,
    marginLeft: SPACING.small,
  },
});