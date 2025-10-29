import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { Ionicons } from '@expo/vector-icons';

export default function ChatScreen() {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([
    { id: 1, text: "Hello! I'm your AI companion. How are you feeling today?", isBot: true },
    { id: 2, text: "I've been feeling a bit anxious lately...", isBot: false },
  ]);

  const sendMessage = () => {
    if (message.trim()) {
      setMessages([...messages, { id: Date.now(), text: message, isBot: false }]);
      setMessage('');
    }
  };

  return (
    <LinearGradient colors={['#0f172a', '#581c87', '#0f172a']} style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
        keyboardVerticalOffset={100}
      >
        <View style={styles.header}>
          <BlurView intensity={20} tint="dark" style={styles.headerCard}>
            <Text style={styles.headerTitle}>AI Therapy Assistant</Text>
            <Text style={styles.headerSubtitle}>I'm here to listen and support you</Text>
          </BlurView>
        </View>

        <ScrollView 
          style={styles.messagesContainer}
          contentContainerStyle={styles.messagesContent}
          showsVerticalScrollIndicator={false}
        >
          {messages.map((msg) => (
            <View
              key={msg.id}
              style={[styles.messageBubble, msg.isBot ? styles.botMessage : styles.userMessage]}
            >
              {msg.isBot ? (
                <LinearGradient
                  colors={['#a855f7', '#ec4899']}
                  style={styles.botBubble}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                >
                  <Text style={styles.messageText}>{msg.text}</Text>
                </LinearGradient>
              ) : (
                <BlurView intensity={20} tint="dark" style={styles.userBubble}>
                  <Text style={styles.messageText}>{msg.text}</Text>
                </BlurView>
              )}
            </View>
          ))}
        </ScrollView>

        <BlurView intensity={20} tint="dark" style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Type your thoughts..."
            placeholderTextColor="#94a3b8"
            value={message}
            onChangeText={setMessage}
            multiline
          />
          <TouchableOpacity style={styles.sendButton} onPress={sendMessage}>
            <LinearGradient
              colors={['#a855f7', '#ec4899']}
              style={styles.sendGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <Ionicons name="send" size={20} color="#fff" />
            </LinearGradient>
          </TouchableOpacity>
        </BlurView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  keyboardView: { flex: 1 },
  header: { paddingTop: 60, paddingHorizontal: 20, paddingBottom: 16 },
  headerCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 20,
    padding: 20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  headerTitle: { fontSize: 22, fontWeight: 'bold', color: '#fff' },
  headerSubtitle: { fontSize: 14, color: '#cbd5e1', marginTop: 4 },
  messagesContainer: { flex: 1, paddingHorizontal: 20 },
  messagesContent: { paddingBottom: 20 },
  messageBubble: { marginBottom: 16 },
  botMessage: { alignItems: 'flex-start' },
  userMessage: { alignItems: 'flex-end' },
  botBubble: {
    maxWidth: '80%',
    borderRadius: 20,
    borderTopLeftRadius: 4,
    padding: 16,
  },
  userBubble: {
    maxWidth: '80%',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 20,
    borderTopRightRadius: 4,
    padding: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  messageText: { color: '#fff', fontSize: 15, lineHeight: 22 },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
    marginBottom: 100,
  },
  input: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 12,
    color: '#fff',
    fontSize: 15,
    maxHeight: 100,
  },
  sendButton: { marginLeft: 12 },
  sendGradient: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
});