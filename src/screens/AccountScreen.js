import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { signOut } from 'firebase/auth';
import { auth } from '../firebaseConfig';
import { useUserProfile } from '../context/UserProfileContext';
import { COLORS, TYPO, SPACING } from '../theme';

export default function AccountScreen() {
  const { profile, setProfile } = useUserProfile();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setProfile({
        id: null,
        name: null,
        email: null,
        measurements: null,
      });
    } catch (err) {
      console.error('Logout error:', err);
    }
  };

  return (
    <View style={styles.container}>
      <Image
        source={require('../../assets/pourtois.png')}
        style={styles.logo}
        resizeMode="contain"
      />

      <Text style={styles.title}>Account</Text>

      {profile?.email ? (
        <>
          <Text style={styles.info}>Signed in as:</Text>
          <Text style={styles.email}>{profile.name || 'No name set'}</Text>
          <Text style={styles.email}>{profile.email}</Text>
        </>
      ) : (
        <Text style={styles.info}>Not signed in</Text>
      )}

      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutText}>Log out</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: COLORS.BG, padding: SPACING.large },
  logo: { width: 140, height: 70, marginBottom: 20 },
  title: { fontFamily: TYPO.DISPLAY, fontSize: 24, color: COLORS.TEXT, marginBottom: 20 },
  info: { fontFamily: TYPO.UI, fontSize: 14, color: COLORS.MUTED },
  email: { fontFamily: TYPO.UI, fontSize: 16, color: COLORS.TEXT, marginBottom: 10 },
  logoutButton: { backgroundColor: COLORS.ACCENT, paddingVertical: 14, paddingHorizontal: 40, borderRadius: 12, marginTop: 30 },
  logoutText: { color: '#fff', fontFamily: TYPO.UI, fontWeight: '700', fontSize: 16 },
});