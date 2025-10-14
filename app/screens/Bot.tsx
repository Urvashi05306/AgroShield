import { Send } from 'lucide-react-native';
import React, { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Alert, Keyboard, KeyboardAvoidingView, Platform, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface Message {
  text: string;
  isBot: boolean;
  timestamp?: string;
}

// API base URL - adjust this to match your backend
const API_BASE = "http://localhost:5000";

export default function BotScreen() {
  const [messages, setMessages] = useState<Message[]>([
    {
      text: "Hello, I'm FarmBot, your AI assistant for crop recommendations. How can I help you today?",
      isBot: true,
    },
  ]);

  const [inputText, setInputText] = useState<string>('');
  const [suggestedQuestions, setSuggestedQuestions] = useState<string[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [showSuggestions, setShowSuggestions] = useState<boolean>(true); // New state to control visibility
  const scrollViewRef = useRef<ScrollView>(null);

  // Fetch suggested questions when component mounts
  useEffect(() => {
    fetchSuggestedQuestions();
  }, []);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({ animated: true });
    }, 100);
  };

  // Improved fetch function with better error handling
  const fetchSuggestedQuestions = async () => {
    try {
      console.log('Fetching suggestions from:', `${API_BASE}/api/bot/suggestions`);
      
      const response = await fetch(`${API_BASE}/api/bot/suggestions`);
      
      // Check if response is OK
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      // Get response as text first to see what we're getting
      const responseText = await response.text();
      console.log('Raw response:', responseText);
      
      // Try to parse as JSON
      let data;
      try {
        data = JSON.parse(responseText);
      } catch (parseError) {
        console.error('JSON parse error:', parseError);
        throw new Error(`Invalid JSON response: ${responseText.substring(0, 100)}`);
      }
      
      if (data.success) {
        setSuggestedQuestions(data.suggestions);
      } else {
        throw new Error('API returned unsuccessful response');
      }
    } catch (error) {
      // Properly handle the unknown error type
      const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
      console.error("Error fetching suggestions:", error);
      // Show alert with detailed error
      Alert.alert(
        "Connection Error",
        `Could not connect to bot API: ${errorMessage}\n\nMake sure:\n1. Backend server is running\n2. Bot routes are added\n3. Correct IP address is used`,
        [{ text: "OK" }]
      );
      // Fallback suggestions
      setSuggestedQuestions([
        "What crop should I plant now?",
        "My soil moisture is low, what should I do?",
        "Show me nearby fertilizer shops",
      ]);
    }
  };

  // Improved send message function
  const sendMessageToBot = async (userMessage: string): Promise<string> => {
    try {
      console.log('Sending message to bot:', userMessage);
      
      const response = await fetch(`${API_BASE}/api/bot/message`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: userMessage }),
      });

      // Check if response is OK
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      // Get response as text first
      const responseText = await response.text();
      console.log('Bot response raw:', responseText);
      
      let data;
      try {
        data = JSON.parse(responseText);
      } catch (parseError) {
        console.error('JSON parse error:', parseError);
        throw new Error(`Invalid JSON response from bot: ${responseText.substring(0, 100)}`);
      }
      
      if (data.success) {
        return data.response;
      } else {
        return "I'm sorry, I encountered an error. Please try again.";
      }
    } catch (error) {
      // Properly handle the unknown error type
      const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
      console.error("Error sending message to bot:", error);
      return "I'm having trouble connecting to the server right now. Please check if the backend is running.";
    }
  };

  const handleSend = async () => {
    if (inputText.trim()) {
      const userMessage = inputText.trim();
      
      // Add user message to chat
      setMessages(prev => [...prev, { text: userMessage, isBot: false }]);
      setInputText('');
      setLoading(true);
      setShowSuggestions(false); // Hide suggestions when user sends first message
      Keyboard.dismiss();

      try {
        // Get bot response from API
        const botResponse = await sendMessageToBot(userMessage);
        
        // Add bot response to chat
        setMessages(prev => [...prev, { text: botResponse, isBot: true }]);
      } catch (error) {
        // Properly handle the unknown error type
        const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
        console.error("Error in handleSend:", error);
        setMessages(prev => [...prev, { 
          text: "Sorry, I'm having trouble responding right now. Please try again.", 
          isBot: true 
        }]);
      } finally {
        setLoading(false);
      }
    }
  };

  const handleSuggestedQuestion = async (question: string) => {
    // Add user question to chat
    setMessages(prev => [...prev, { text: question, isBot: false }]);
    setLoading(true);
    setShowSuggestions(false); // Hide suggestions when user selects a suggested question

    try {
      // Get bot response from API
      const botResponse = await sendMessageToBot(question);
      
      // Add bot response to chat
      setMessages(prev => [...prev, { text: botResponse, isBot: true }]);
    } catch (error) {
      // Properly handle the unknown error type
      const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
      console.error("Error in handleSuggestedQuestion:", error);
      setMessages(prev => [...prev, { 
        text: "Sorry, I'm having trouble responding right now. Please try again.", 
        isBot: true 
      }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* Header */}
      <View className="px-4 py-3 flex-row justify-center items-center border-b border-gray-100">
        <Text 
          className="text-gray-800 text-center"
          style={{ fontSize: 18, fontWeight: '600' }}
        >
          Farm Bot
        </Text>
      </View>

      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
      >
        {/* Chat Messages */}
        <ScrollView 
          ref={scrollViewRef}
          style={{ flex: 1, paddingHorizontal: 16, paddingTop: 16 }}
          contentContainerStyle={{ paddingBottom: 20 }}
          showsVerticalScrollIndicator={false}
        >
          {messages.map((message, index) => (
            <View
              key={index}
              style={{
                flexDirection: 'row',
                marginBottom: 16,
                justifyContent: message.isBot ? 'flex-start' : 'flex-end',
              }}
            >
              {message.isBot && (
                <View style={{ flexDirection: 'row', alignItems: 'flex-start' }}>
                  <View
                    style={{
                      height: 32,
                      width: 32,
                      borderRadius: 16,
                      marginRight: 8,
                      backgroundColor: '#dcfce7',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Text style={{ fontSize: 16, fontWeight: 'bold', color: '#22c55e' }}>🤖</Text>
                  </View>
                  <View
                    style={{
                      paddingHorizontal: 16,
                      paddingVertical: 12,
                      borderRadius: 16,
                      maxWidth: '80%',
                      backgroundColor: '#f3f4f6',
                    }}
                  >
                    <Text style={{ color: '#1f2937', lineHeight: 20 }}>{message.text}</Text>
                  </View>
                </View>
              )}
              
              {!message.isBot && (
                <View
                  style={{
                    paddingHorizontal: 16,
                    paddingVertical: 12,
                    borderRadius: 16,
                    maxWidth: '80%',
                    backgroundColor: '#22c55e',
                  }}
                >
                  <Text style={{ color: '#fff', lineHeight: 20 }}>{message.text}</Text>
                </View>
              )}
            </View>
          ))}
          
          {/* Loading indicator when bot is typing */}
          {loading && (
            <View style={{ flexDirection: 'row', alignItems: 'flex-start', marginBottom: 20 }}>
              <View
                style={{
                  height: 32,
                  width: 32,
                  borderRadius: 16,
                  marginRight: 8,
                  backgroundColor: '#dcfce7',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Text style={{ fontSize: 16, fontWeight: 'bold', color: '#22c55e' }}>🤖</Text>
              </View>
              <View
                style={{
                  paddingHorizontal: 16,
                  paddingVertical: 12,
                  borderRadius: 16,
                  backgroundColor: '#f3f4f6',
                }}
              >
                <ActivityIndicator size="small" color="#22c55e" />
              </View>
            </View>
          )}
        </ScrollView>

        {/* Suggested Questions - Only show if showSuggestions is true */}
        {showSuggestions && suggestedQuestions.length > 0 && (
          <View style={{ marginBottom: 16, paddingHorizontal: 16 }}>
            {suggestedQuestions.map((question, index) => (
              <TouchableOpacity
                key={index}
                onPress={() => handleSuggestedQuestion(question)}
                disabled={loading}
                style={{
                  backgroundColor: '#f3f4f6',
                  borderRadius: 12,
                  padding: 12,
                  marginBottom: 8,
                  opacity: loading ? 0.6 : 1,
                }}
              >
                <Text style={{ color: '#1f2937' }}>{question}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* Input Area */}
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            paddingHorizontal: 16,
            paddingVertical: 12,
            borderTopWidth: 1,
            borderTopColor: '#f3f4f6',
            backgroundColor: '#fff',
            paddingBottom: 45,
          }}
        >
          <TextInput
            value={inputText}
            onChangeText={setInputText}
            placeholder="Type a message"
            placeholderTextColor="#9CA3AF"
            style={{
              flex: 1,
              backgroundColor: '#f3f4f6',
              borderRadius: 24,
              paddingHorizontal: 16,
              paddingVertical: 12,
              marginRight: 8,
              color: '#111827',
              fontSize: 16,
            }}
            editable={!loading}
          />
          <TouchableOpacity
            onPress={handleSend}
            disabled={loading || !inputText.trim()}
            style={{
              backgroundColor: '#22c55e',
              height: 48,
              width: 48,
              borderRadius: 24,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {loading ? (
              <ActivityIndicator size="small" color="white" />
            ) : (
              <Send size={20} color="white" />
            )}
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}