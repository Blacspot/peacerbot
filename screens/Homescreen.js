import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Feather as Icon } from '@expo/vector-icons';

export default function HomeScreen() {
  return (
    <LinearGradient
      colors={['#0f172a', '#581c87', '#0f172a']}
      style={styles.container}
    >
      <ScrollView style={styles.scrollView}>
        {/* Welcome Card */}
        <View style={styles.glassCard}>
          <Text style={styles.welcomeText}>Welcome back, ---</Text>
          <Text style={styles.subtitleText}>How are you feeling today?</Text>
          
          {/* Mood Selector */}
          <View style={styles.moodSelector}>
            {['😊', '😐', '😔', '😰', '😡'].map((emoji, i) => (
              <TouchableOpacity key={i} style={styles.moodButton}>
                <Text style={styles.moodEmoji}>{emoji}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Quick Actions Grid */}
        <View style={styles.actionsGrid}>
          <TouchableOpacity style={styles.actionButton}>
            <LinearGradient
              colors={['#a855f7', '#ec4899']}
              style={styles.actionGradient}
            >
              <Icon name="plus" size={32} color="#fff" />
            </LinearGradient>
            <Text style={styles.actionText}>New Entry</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionButton}>
            <LinearGradient
              colors={['#3b82f6', '#06b6d4']}
              style={styles.actionGradient}
            >
              <Icon name="mic" size={32} color="#fff" />
            </LinearGradient>
            <Text style={styles.actionText}>Voice Entry</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollView: { flex: 1, padding: 20 },
  glassCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 24,
    padding: 20,
    marginBottom: 20,
  },
  welcomeText: { fontSize: 24, fontWeight: 'bold', color: '#fff' },
  subtitleText: { fontSize: 14, color: '#cbd5e1', marginTop: 4 },
  moodSelector: { flexDirection: 'row', justifyContent: 'space-around', marginTop: 20 },
  moodButton: { padding: 8 },
  moodEmoji: { fontSize: 40 },
  actionsGrid: { flexDirection: 'row', gap: 16 },
  actionButton: { flex: 1, alignItems: 'center' },
  actionGradient: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionText: { color: '#fff', fontWeight: '600', marginTop: 12 },
});