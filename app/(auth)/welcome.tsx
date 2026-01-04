import { useRouter } from 'expo-router';
import { Sparkles } from 'lucide-react-native';
import { MotiText, MotiView } from 'moti';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

import { Pet3D } from '@/components/Pet3D';

export default function WelcomeScreen() {
  const router = useRouter();

  return (
    <View className="flex-1 bg-white">
      <View className="flex-1 justify-center items-center px-8">
        <MotiView
          from={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', duration: 1000 }}
          className="w-full h-48 items-center justify-center mb-8"
        >
          <Pet3D />
        </MotiView>

        <MotiText
          from={{ opacity: 0, translateY: 20 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ delay: 300 }}
          className="text-4xl font-bold text-primary-900 text-center"
        >
          PetCare AI
        </MotiText>

        <MotiText
          from={{ opacity: 0, translateY: 20 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ delay: 500 }}
          className="text-lg text-gray-500 text-center mt-4"
        >
          Your smart companion for pet health and happiness.
        </MotiText>

        <MotiView
          from={{ opacity: 0, translateY: 20 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ delay: 700 }}
          className="w-full mt-12 space-y-4"
        >
          <TouchableOpacity
            onPress={() => router.push('/(auth)/login')}
            className="bg-primary-600 py-4 rounded-2xl items-center shadow-lg shadow-primary-300"
          >
            <Text className="text-white text-lg font-semibold">Get Started</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => router.push('/(auth)/signup')}
            className="border-2 border-primary-600 py-4 rounded-2xl items-center mt-4"
          >
            <Text className="text-primary-600 text-lg font-semibold">Create Account</Text>
          </TouchableOpacity>
        </MotiView>
      </View>

      <MotiView
        from={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1000 }}
        className="absolute bottom-10 flex-row items-center space-x-2"
        style={{ alignSelf: 'center' }}
      >
        <Sparkles size={16} color="#8b5cf6" />
        <Text className="text-primary-400 font-medium">Powered by Gemini AI</Text>
      </MotiView>
    </View>
  );
}
