import { auth } from '@/lib/firebaseConfig';
import { useRouter } from 'expo-router';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { ArrowLeft, Eye, EyeOff, Lock, Mail, User } from 'lucide-react-native';
import { MotiView } from 'moti';
import React, { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function SignupScreen() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSignup = async () => {
    if (!name || !email || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    setLoading(true);
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(userCredential.user, { displayName: name });
      router.replace('/(tabs)');
    } catch (error: any) {
      Alert.alert('Signup Failed', error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      className="flex-1 bg-white"
    >
      <ScrollView showsVerticalScrollIndicator={false} className="flex-1 px-8 pt-16">
        <TouchableOpacity
          onPress={() => router.back()}
          className="w-10 h-10 items-center justify-center rounded-full bg-gray-100 mb-8"
        >
          <ArrowLeft size={24} color="#1f2937" />
        </TouchableOpacity>

        <MotiView
          from={{ opacity: 0, translateX: -20 }}
          animate={{ opacity: 1, translateX: 0 }}
          transition={{ type: 'timing', duration: 500 }}
        >
          <Text className="text-3xl font-bold text-primary-900">Create Account</Text>
          <Text className="text-gray-500 mt-2">Join us and take better care of your pets</Text>
        </MotiView>

        <MotiView
          from={{ opacity: 0, translateY: 20 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ delay: 200 }}
          className="mt-12 space-y-6"
        >
          <View>
            <Text className="text-gray-700 font-medium mb-2 ml-1">Full Name</Text>
            <View className="flex-row items-center border border-gray-200 rounded-2xl px-4 py-3 bg-gray-50">
              <User size={20} color="#9ca3af" className="mr-3" />
              <TextInput
                value={name}
                onChangeText={setName}
                placeholder="John Doe"
                className="flex-1 text-gray-900 ml-2"
              />
            </View>
          </View>

          <View className="mt-4">
            <Text className="text-gray-700 font-medium mb-2 ml-1">Email Address</Text>
            <View className="flex-row items-center border border-gray-200 rounded-2xl px-4 py-3 bg-gray-50">
              <Mail size={20} color="#9ca3af" className="mr-3" />
              <TextInput
                value={email}
                onChangeText={setEmail}
                placeholder="example@mail.com"
                className="flex-1 text-gray-900 ml-2"
                autoCapitalize="none"
                keyboardType="email-address"
              />
            </View>
          </View>

          <View className="mt-4">
            <Text className="text-gray-700 font-medium mb-2 ml-1">Password</Text>
            <View className="flex-row items-center border border-gray-200 rounded-2xl px-4 py-3 bg-gray-50">
              <Lock size={20} color="#9ca3af" className="mr-3" />
              <TextInput
                value={password}
                onChangeText={setPassword}
                placeholder="********"
                className="flex-1 text-gray-900 ml-2"
                secureTextEntry={!showPassword}
              />
              <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                {showPassword ? <EyeOff size={20} color="#9ca3af" /> : <Eye size={20} color="#9ca3af" />}
              </TouchableOpacity>
            </View>
          </View>

          <TouchableOpacity
            onPress={handleSignup}
            disabled={loading}
            className={`bg-primary-600 py-4 rounded-2xl items-center shadow-lg shadow-primary-300 mt-6 ${loading ? 'opacity-70' : ''}`}
          >
            <Text className="text-white text-lg font-semibold">
              {loading ? 'Creating Account...' : 'Sign Up'}
            </Text>
          </TouchableOpacity>
        </MotiView>

        <View className="flex-row justify-center mt-10 mb-10">
          <Text className="text-gray-600">Already have an account? </Text>
          <TouchableOpacity onPress={() => router.push('/(auth)/login')}>
            <Text className="text-primary-600 font-bold">Sign In</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
