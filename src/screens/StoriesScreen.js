import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Header from '../components/Header';
import { COLORS, TYPO, SPACING } from '../theme';

export default function StoriesScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Header navigation={navigation} />
      <View style={styles.content}>
        <Text style={styles.title}>Stories</Text>
        <Text style={styles.body}>
          Editorial stories, lookbooks, and brand updates will appear here.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.BG },
  content: { flex: 1, padding: SPACING.large, justifyContent: 'center' },
  title: { fontFamily: TYPO.DISPLAY, fontSize: 22, color: COLORS.TEXT, marginBottom: SPACING.medium },
  body: { fontFamily: TYPO.UI, fontSize: 16, color: COLORS.MUTED },
});