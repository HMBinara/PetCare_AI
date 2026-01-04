import { useAuth } from '@/context/AuthContext';
import { db } from '@/lib/firebaseConfig';
import { getGeminiResponse } from '@/lib/gemini';
import { useRouter } from 'expo-router';
import { collection, onSnapshot, query, where } from 'firebase/firestore';
import { ArrowLeft, Cat, ChevronDown, Dog, Send } from 'lucide-react-native';
import { MotiView } from 'moti';
import React, { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Alert, KeyboardAvoidingView, Platform, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function AIDoctorScreen() {
  const { user } = useAuth();
  const router = useRouter();
  const [pets, setPets] = useState<any[]>([]);
  const [selectedPet, setSelectedPet] = useState<any>(null);
  const [messages, setMessages] = useState<any[]>([]);
  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPetPicker, setShowPetPicker] = useState(true);
  const scrollViewRef = useRef<ScrollView>(null);

  useEffect(() => {
    if (!user) return;

    const q = query(collection(db, 'pets'), where('ownerId', '==', user.uid));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const petList = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setPets(petList);
    });

    return unsubscribe;
  }, [user]);

  const handleSendMessage = async () => {
    if (!inputText.trim() || !selectedPet) return;

    const userMessage = { role: 'user', content: inputText, id: Date.now() };
    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setLoading(true);

    try {
      const response = await getGeminiResponse(inputText, selectedPet);
      const botMessage = { role: 'bot', content: response, id: Date.now() + 1 };
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      Alert.alert('Error', 'Failed to get a response from the AI Doctor.');
    } finally {
      setLoading(false);
    }
  };

  const selectPet = (pet: any) => {
    setSelectedPet(pet);
    setShowPetPicker(false);
    setMessages([
      { 
        role: 'bot', 
        content: `Hello! I'm your AI Pet Doctor. I'm ready to help you with ${pet.name}. How can I assist you today?`,
        id: 'welcome'
      }
    ]);
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
      className="flex-1 bg-white"
    >
      {/* Header */}
      <View className="pt-12 px-6 pb-4 bg-primary-600 rounded-b-[30px] shadow-lg shadow-primary-200">
        <View className="flex-row items-center">
          <TouchableOpacity onPress={() => router.back()} className="mr-4">
            <ArrowLeft size={24} color="white" />
          </TouchableOpacity>
          <View>
            <Text className="text-white text-2xl font-bold">AI Pet Doctor</Text>
            {selectedPet && (
              <Text className="text-primary-100 text-xs font-medium">Chatting about: {selectedPet.name}</Text>
            )}
          </View>
        </View>
      </View>

      {showPetPicker ? (
        <View className="flex-1 px-6 pt-10">
          <Text className="text-xl font-bold text-gray-900 mb-6">Which pet should I help with?</Text>
          <ScrollView showsVerticalScrollIndicator={false}>
            {pets.length > 0 ? (
              pets.map((pet) => (
                <TouchableOpacity
                  key={pet.id}
                  onPress={() => selectPet(pet)}
                  className="bg-gray-50 border border-gray-100 p-4 rounded-2xl mb-4 flex-row items-center"
                >
                  <View className="w-12 h-12 bg-primary-100 rounded-full items-center justify-center mr-4">
                    {pet.type.toLowerCase() === 'dog' ? <Dog size={24} color="#8b5cf6" /> : <Cat size={24} color="#8b5cf6" />}
                  </View>
                  <View className="flex-1">
                    <Text className="text-lg font-bold text-gray-900">{pet.name}</Text>
                    <Text className="text-gray-500">{pet.breed || pet.type}</Text>
                  </View>
                  <ChevronDown size={20} color="#9ca3af" />
                </TouchableOpacity>
              ))
            ) : (
              <View className="items-center justify-center pt-10">
                <Text className="text-gray-400 text-center mb-6">You haven't added any pets yet!</Text>
                <TouchableOpacity 
                   onPress={() => router.push('/(tabs)')}
                   className="bg-primary-600 px-6 py-3 rounded-full"
                >
                  <Text className="text-white font-bold">Go to Home & Add Pet</Text>
                </TouchableOpacity>
              </View>
            )}
          </ScrollView>
        </View>
      ) : (
        <View className="flex-1">
          <ScrollView
            ref={scrollViewRef}
            className="flex-1 px-4 pt-4"
            onContentSizeChange={() => scrollViewRef.current?.scrollToEnd({ animated: true })}
            showsVerticalScrollIndicator={false}
          >
            {messages.map((msg) => (
              <MotiView
                key={msg.id}
                from={{ opacity: 0, translateY: 10, scale: 0.95 }}
                animate={{ opacity: 1, translateY: 0, scale: 1 }}
                className={`mb-4 max-w-[85%] ${msg.role === 'user' ? 'self-end' : 'self-start'}`}
              >
                <View className={`p-4 rounded-3xl ${msg.role === 'user' ? 'bg-primary-600 rounded-tr-none' : 'bg-gray-100 rounded-tl-none'}`}>
                  <Text className={`text-[15px] leading-6 ${msg.role === 'user' ? 'text-white' : 'text-gray-800'}`}>
                    {msg.content}
                  </Text>
                </View>
                <Text className={`text-[10px] mt-1 text-gray-400 ${msg.role === 'user' ? 'text-right' : 'text-left'}`}>
                  {msg.role === 'user' ? 'You' : 'AI Doctor'}
                </Text>
              </MotiView>
            ))}
            {loading && (
              <MotiView from={{ opacity: 0 }} animate={{ opacity: 1 }} className="self-start mb-4 bg-gray-100 p-4 rounded-3xl rounded-tl-none">
                <ActivityIndicator color="#8b5cf6" size="small" />
              </MotiView>
            )}
          </ScrollView>

          {/* Input Area */}
          <View className="p-4 border-t border-gray-100 flex-row items-center bg-white">
            <TextInput
              value={inputText}
              onChangeText={setInputText}
              placeholder="Type a message..."
              className="flex-1 bg-gray-50 border border-gray-100 rounded-2xl px-5 py-3 text-gray-900 mr-2"
              multiline
            />
            <TouchableOpacity
              onPress={handleSendMessage}
              disabled={loading || !inputText.trim()}
              className={`bg-primary-600 w-12 h-12 rounded-2xl items-center justify-center ${loading || !inputText.trim() ? 'opacity-50' : ''}`}
            >
              <Send size={20} color="white" />
            </TouchableOpacity>
          </View>
          
          <TouchableOpacity 
            onPress={() => setShowPetPicker(true)}
            className="pb-6 pt-2 items-center"
          >
            <Text className="text-primary-600 text-xs font-bold">Switch Pet Context</Text>
          </TouchableOpacity>
        </View>
      )}
    </KeyboardAvoidingView>
  );
}
