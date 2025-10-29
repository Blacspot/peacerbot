import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import * as Haptics from 'expo-haptics';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const [selectedMood, setSelectedMood] = useState<string | null>(null);

  const moods = [
    { emoji: '😊', label: 'Happy', value: 5 },
    { emoji: '😐', label: 'Neutral', value: 3 },
    { emoji: '😔', label: 'Sad', value: 2 },
    { emoji: '😰', label: 'Anxious', value: 2 },
    { emoji: '😡', label: 'Angry', value: 1 },
  ];

  const recentEntries = [
    { id: 1, date: '2025-10-28', mood: '😊', preview: 'Today was a good day...', sentiment: 'positive' },
    { id: 2, date: '2025-10-27', mood: '😐', preview: 'Feeling neutral...', sentiment: 'neutral' },
    { id: 3, date: '2025-10-26', mood: '😔', preview: 'Struggled with anxiety...', sentiment: 'negative' },
  ];

  const moodData = [
    { day: 'Mon', value: 6 },
    { day: 'Tue', value: 4 },
    { day: 'Wed', value: 7 },
    { day: 'Thu', value: 5 },
    { day: 'Fri', value: 8 },
    { day: 'Sat', value: 7 },
    { day: 'Sun', value: 6 },
  ];

  const handleMoodSelect = (emoji: string) => {
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    setSelectedMood(emoji);
  };

  return (
    <LinearGradient colors={['#0f172a', '#581c87', '#0f172a']} style={styles.container}>
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Welcome Card */}
        <BlurView intensity={20} tint="dark" style={styles.glassCard}>
          <View style={styles.headerRow}>
            <View>
              <Text style={styles.welcomeText}>Welcome back, Alex</Text>
              <Text style={styles.subtitleText}>How are you feeling today?</Text>
            </View>
            <TouchableOpacity style={styles.themeButton}>
              <Ionicons name="sunny" size={24} color="#fbbf24" />
            </TouchableOpacity>
          </View>

          {/* Mood Selector */}
          <View style={styles.moodSelector}>
            {moods.map((mood, i) => (
              <TouchableOpacity
                key={i}
                style={[
                  styles.moodButton,
                  selectedMood === mood.emoji && styles.moodButtonActive,
                ]}
                onPress={() => handleMoodSelect(mood.emoji)}
              >
                <Text style={styles.moodEmoji}>{mood.emoji}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </BlurView>

        {/* Quick Actions */}
        <View style={styles.actionsGrid}>
          <TouchableOpacity style={styles.actionButton}>
            <LinearGradient
              colors={['#a855f7', '#ec4899']}
              style={styles.actionGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <Ionicons name="add" size={32} color="#fff" />
            </LinearGradient>
            <Text style={styles.actionText}>New Entry</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionButton}>
            <LinearGradient
              colors={['#3b82f6', '#06b6d4']}
              style={styles.actionGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <Ionicons name="mic" size={32} color="#fff" />
            </LinearGradient>
            <Text style={styles.actionText}>Voice Entry</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionButton}>
            <LinearGradient
              colors={['#10b981', '#059669']}
              style={styles.actionGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <Ionicons name="chatbubble" size={32} color="#fff" />
            </LinearGradient>
            <Text style={styles.actionText}>AI Chat</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionButton}>
            <LinearGradient
              colors={['#f97316', '#ef4444']}
              style={styles.actionGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <Ionicons name="sparkles" size={32} color="#fff" />
            </LinearGradient>
            <Text style={styles.actionText}>Insights</Text>
          </TouchableOpacity>
        </View>

        {/* Weekly Mood Chart */}
        <BlurView intensity={20} tint="dark" style={styles.glassCard}>
          <Text style={styles.sectionTitle}>This Week's Journey</Text>
          <View style={styles.chartContainer}>
            {moodData.map((item, i) => (
              <View key={i} style={styles.chartBar}>
                <LinearGradient
                  colors={['#a855f7', '#ec4899']}
                  style={[styles.bar, { height: item.value * 12 }]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 0, y: 1 }}
                />
                <Text style={styles.chartLabel}>{item.day}</Text>
              </View>
            ))}
          </View>
        </BlurView>

        {/* Recent Entries */}
        <BlurView intensity={20} tint="dark" style={styles.glassCard}>
          <Text style={styles.sectionTitle}>Recent Reflections</Text>
          {recentEntries.map((entry) => (
            <TouchableOpacity key={entry.id} style={styles.entryCard}>
              <Text style={styles.entryEmoji}>{entry.mood}</Text>
              <View style={styles.entryContent}>
                <View style={styles.entryHeader}>
                  <Text style={styles.entryDate}>{entry.date}</Text>
                  <View
                    style={[
                      styles.sentimentBadge,
                      entry.sentiment === 'positive' && styles.sentimentPositive,
                      entry.sentiment === 'neutral' && styles.sentimentNeutral,
                      entry.sentiment === 'negative' && styles.sentimentNegative,
                    ]}
                  >
                    <Text style={styles.sentimentText}>{entry.sentiment}</Text>
                  </View>
                </View>
                <Text style={styles.entryPreview}>{entry.preview}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </BlurView>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingTop: 60,
    paddingBottom: 120,
  },
  glassCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 24,
    padding: 20,
    marginBottom: 20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  subtitleText: {
    fontSize: 14,
    color: '#cbd5e1',
    marginTop: 4,
  },
  themeButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(251, 191, 36, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  moodSelector: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  moodButton: {
    padding: 8,
    borderRadius: 16,
  },
  moodButtonActive: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  moodEmoji: {
    fontSize: 36,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
    marginBottom: 20,
  },
  actionButton: {
    width: (width - 56) / 2,
    alignItems: 'center',
  },
  actionGradient: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  actionText: {
    color: '#fff',
    fontWeight: '600',
    marginTop: 12,
    fontSize: 14,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 16,
  },
  chartContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: 120,
  },
  chartBar: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  bar: {
    width: '70%',
    borderRadius: 8,
    marginBottom: 8,
  },
  chartLabel: {
    fontSize: 11,
    color: '#94a3b8',
  },
  entryCard: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
  entryEmoji: {
    fontSize: 32,
    marginRight: 12,
  },
  entryContent: {
    flex: 1,
  },
  entryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  entryDate: {
    fontSize: 13,
    fontWeight: '600',
    color: '#fff',
  },
  sentimentBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  sentimentPositive: {
    backgroundColor: 'rgba(16, 185, 129, 0.2)',
  },
  sentimentNeutral: {
    backgroundColor: 'rgba(59, 130, 246, 0.2)',
  },
  sentimentNegative: {
    backgroundColor: 'rgba(239, 68, 68, 0.2)',
  },
  sentimentText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#fff',
  },
  entryPreview: {
    fontSize: 13,
    color: '#cbd5e1',
    lineHeight: 18,
  },
});