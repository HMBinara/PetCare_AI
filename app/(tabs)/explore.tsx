import { auth } from '@/lib/firebaseConfig';
import { Bell, CircleHelp, Info, LogOut, Shield, User } from 'lucide-react-native';
import { MotiView } from 'moti';
import React from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';

export default function ExploreScreen() {
  const handleLogout = () => {
    auth.signOut();
  };

  const SettingsItem = ({ icon: Icon, title, description }: any) => (
    <TouchableOpacity className="flex-row items-center border-b border-gray-50 py-5">
      <View className="bg-primary-50 p-3 rounded-2xl mr-4">
        <Icon size={22} color="#8b5cf6" />
      </View>
      <View className="flex-1">
        <Text className="text-gray-900 font-bold text-lg">{title}</Text>
        <Text className="text-gray-500 text-sm">{description}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View className="flex-1 bg-white pt-12">
      <ScrollView className="px-6">
        <Text className="text-3xl font-bold text-primary-900 mb-8">Settings</Text>
        
        <MotiView
          from={{ opacity: 0, translateY: 20 }}
          animate={{ opacity: 1, translateY: 0 }}
          className="space-y-2"
        >
          <SettingsItem icon={User} title="Edit Profile" description="Change your name and avatar" />
          <SettingsItem icon={Bell} title="Notifications" description="Customize alerts for your pets" />
          <SettingsItem icon={Shield} title="Privacy" description="Manage your data and security" />
          <SettingsItem icon={CircleHelp} title="Help Center" description="Get support for the app" />
          <SettingsItem icon={Info} title="About" description="Learn more about PetCare AI" />
          
          <TouchableOpacity 
            onPress={handleLogout}
            className="flex-row items-center py-6 mt-4"
          >
            <View className="bg-red-50 p-3 rounded-2xl mr-4">
              <LogOut size={22} color="#ef4444" />
            </View>
            <Text className="text-red-500 font-bold text-lg">Sign Out</Text>
          </TouchableOpacity>
        </MotiView>
      </ScrollView>
    </View>
  );
}
