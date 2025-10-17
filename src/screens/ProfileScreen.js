import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Image, Alert } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { updateProfile } from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, db } from '../firebaseConfig';
import { COLORS, TYPO, SPACING } from '../theme';
import Header from '../components/Header';

export default function ProfileScreen({ navigation }) {
  const user = auth.currentUser;
  const [name, setName] = useState(user?.displayName || '');
  const [tagline, setTagline] = useState('');
  const [avatar, setAvatar] = useState(user?.photoURL || null);

  // Load Firestore data on mount
  useEffect(() => {
    const loadProfile = async () => {
      if (user) {
        const ref = doc(db, 'users', user.uid);
        const snap = await getDoc(ref);
        if (snap.exists()) {
          const data = snap.data();
          if (data.tagline) setTagline(data.tagline);
        }
      }
    };
    loadProfile();
  }, [user]);

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7,
    });
    if (!result.canceled) {
      setAvatar(result.assets[0].uri);
    }
  };

  const saveProfile = async () => {
    try {
      // Update Auth profile
      await updateProfile(user, {
        displayName: name,
        photoURL: avatar,
      });

      // Update Firestore custom fields
      await setDoc(
        doc(db, 'users', user.uid),
        { tagline },
        { merge: true }
      );

      Alert.alert('Profile Updated', 'Your changes have been saved.');
      navigation.goBack();
    } catch (error) {
      Alert.alert('Update Failed', error.message);
    }
  };

  return (
    <View style={styles.container}>
      <Header navigation={navigation} showCart />
      <View style={styles.content}>
        <TouchableOpacity onPress={pickImage}>
          <Image
            source={avatar ? { uri: avatar } : require('../../assets/avatar-placeholder.png')}
            style={styles.avatar}
          />
        </TouchableOpacity>
        <TextInput
          style={styles.input}
          value={name}
          onChangeText={setName}
          placeholder="Your Name"
          placeholderTextColor={COLORS.MUTED}
        />
        <TextInput
          style={styles.input}
          value={tagline}
          onChangeText={setTagline}
          placeholder="Your Tagline"
          placeholderTextColor={COLORS.MUTED}
        />
        <TouchableOpacity style={styles.saveBtn} onPress={saveProfile}>
          <Text style={styles.saveText}>Save Changes</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.BG },
  content: { flex: 1, alignItems: 'center', padding: SPACING.large },
  avatar: { width: 100, height: 100, borderRadius: 50, marginBottom: SPACING.large },
  input: {
    width: '100%',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.SURFACE,
    fontFamily: TYPO.UI,
    fontSize: 16,
    color: COLORS.TEXT,
    marginBottom: SPACING.large,
    paddingVertical: 8,
  },
  saveBtn: {
    backgroundColor: COLORS.TEXT,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 12,
  },
  saveText: { fontFamily: TYPO.DISPLAY, fontSize: 16, color: COLORS.BG },
});