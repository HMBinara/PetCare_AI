import { PetCard } from '@/components/PetCard';
import { useAuth } from '@/context/AuthContext';
import { auth, db } from '@/lib/firebaseConfig';
import { useRouter } from 'expo-router';
import { addDoc, collection, deleteDoc, doc, onSnapshot, query, where } from 'firebase/firestore';
import { BookOpen, LogOut, Plus, Stethoscope, X } from 'lucide-react-native';
import { MotiView } from 'moti';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, Modal, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function HomeScreen() {
  const { user } = useAuth();
  const router = useRouter();
  const [pets, setPets] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalVisible, setModalVisible] = useState(false);
  const [name, setName] = useState('');
  const [type, setType] = useState('Dog');
  const [breed, setBreed] = useState('');
  const [birthday, setBirthday] = useState('');

  useEffect(() => {
    if (!user) return;

    const q = query(collection(db, 'pets'), where('ownerId', '==', user.uid));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const petList = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setPets(petList);
      setLoading(false);
    });

    return unsubscribe;
  }, [user]);

  const handleAddPet = async () => {
    if (!name || !type || !birthday) {
      Alert.alert('Error', 'Please fill in Name, Type and Birthday');
      return;
    }

    try {
      await addDoc(collection(db, 'pets'), {
        name,
        type,
        breed,
        birthday,
        ownerId: user?.uid,
        createdAt: new Date().toISOString()
      });
      setModalVisible(false);
      setName('');
      setBreed('');
      setBirthday('');
    } catch (error: any) {
      Alert.alert('Error', error.message);
    }
  };

  const handleDeletePet = async (id: string) => {
    Alert.alert('Delete Pet', 'Are you sure you want to remove this pet?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', onPress: async () => await deleteDoc(doc(db, 'pets', id)), style: 'destructive' }
    ]);
  };

  const handleLogout = () => {
    auth.signOut();
  };

  return (
    <View className="flex-1 bg-white pt-12">
      <ScrollView showsVerticalScrollIndicator={false} className="px-6">
        {/* Header */}
        <View className="flex-row justify-between items-center mb-8">
          <View>
            <Text className="text-gray-500 text-lg">Hello,</Text>
            <Text className="text-3xl font-bold text-primary-900">{user?.displayName || 'Pet Lover'}</Text>
          </View>
          <TouchableOpacity onPress={handleLogout} className="bg-gray-100 p-3 rounded-full">
            <LogOut size={24} color="#4b5563" />
          </TouchableOpacity>
        </View>

        {/* Feature Cards */}
        <View className="flex-row justify-between mb-10">
          <TouchableOpacity
            onPress={() => router.push('/(tabs)/ai-doctor')}
            className="bg-primary-500 w-[48%] p-5 rounded-3xl shadow-lg shadow-primary-200"
          >
            <View className="bg-white/20 w-12 h-12 rounded-2xl items-center justify-center mb-4">
              <Stethoscope size={28} color="white" />
            </View>
            <Text className="text-white font-bold text-lg">AI Doctor</Text>
            <Text className="text-white/80 text-xs">Chat with AI Expert</Text>
          </TouchableOpacity>

          <TouchableOpacity className="bg-gray-50 w-[48%] p-5 rounded-3xl border border-gray-100">
            <View className="bg-primary-100 w-12 h-12 rounded-2xl items-center justify-center mb-4">
              <BookOpen size={28} color="#8b5cf6" />
            </View>
            <Text className="text-gray-900 font-bold text-lg">Guides</Text>
            <Text className="text-gray-500 text-xs">Health & Care Tips</Text>
          </TouchableOpacity>
        </View>

        {/* Pets Section */}
        <View className="flex-row justify-between items-center mb-6">
          <Text className="text-2xl font-bold text-gray-900">Your Pets</Text>
          <TouchableOpacity
            onPress={() => setModalVisible(true)}
            className="flex-row items-center bg-primary-100 px-4 py-2 rounded-full"
          >
            <Plus size={20} color="#8b5cf6" className="mr-1" />
            <Text className="text-primary-600 font-bold">Add Pet</Text>
          </TouchableOpacity>
        </View>

        {loading ? (
          <ActivityIndicator color="#8b5cf6" />
        ) : pets.length > 0 ? (
          pets.map((pet) => (
            <PetCard key={pet.id} pet={pet} onDelete={handleDeletePet} />
          ))
        ) : (
          <View className="bg-gray-50 rounded-3xl p-10 items-center justify-center border border-dashed border-gray-300">
            <Text className="text-gray-400 text-center">No pets added yet. Click "Add Pet" to start!</Text>
          </View>
        )}
      </ScrollView>

      {/* Add Pet Modal */}
      <Modal visible={modalVisible} animationType="slide" transparent>
        <View className="flex-1 justify-end bg-black/50">
          <MotiView
            from={{ translateY: 300 }}
            animate={{ translateY: 0 }}
            className="bg-white rounded-t-[40px] px-8 py-10"
          >
            <View className="flex-row justify-between items-center mb-8">
              <Text className="text-2xl font-bold text-gray-900">Add New Pet</Text>
              <TouchableOpacity onPress={() => setModalVisible(false)} className="bg-gray-100 p-2 rounded-full">
                <X size={20} color="#6b7280" />
              </TouchableOpacity>
            </View>

            <View className="space-y-6">
              <View>
                <Text className="text-gray-700 font-medium mb-2">Pet Name</Text>
                <TextInput
                  value={name}
                  onChangeText={setName}
                  placeholder="e.g. Buddy"
                  className="bg-gray-50 border border-gray-100 rounded-2xl px-5 py-3 text-gray-900"
                />
              </View>

              <View className="flex-row space-x-4 mt-4">
                <View className="flex-1">
                  <Text className="text-gray-700 font-medium mb-2">Type</Text>
                  <View className="flex-row space-x-2">
                    <TouchableOpacity
                      onPress={() => setType('Dog')}
                      className={`flex-1 py-3 rounded-2xl items-center border ${type === 'Dog' ? 'bg-primary-500 border-primary-500' : 'bg-gray-50 border-gray-100'}`}
                    >
                      <Text className={type === 'Dog' ? 'text-white font-bold' : 'text-gray-600'}>Dog</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      onPress={() => setType('Cat')}
                      className={`flex-1 py-3 rounded-2xl items-center border ${type === 'Cat' ? 'bg-primary-500 border-primary-500' : 'bg-gray-50 border-gray-100'}`}
                    >
                      <Text className={type === 'Cat' ? 'text-white font-bold' : 'text-gray-600'}>Cat</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>

              <View className="mt-4">
                <Text className="text-gray-700 font-medium mb-2">Breed (Optional)</Text>
                <TextInput
                  value={breed}
                  onChangeText={setBreed}
                  placeholder="e.g. Golden Retriever"
                  className="bg-gray-50 border border-gray-100 rounded-2xl px-5 py-3 text-gray-900"
                />
              </View>

              <View className="mt-4">
                <Text className="text-gray-700 font-medium mb-2">Birthday (YYYY-MM-DD)</Text>
                <TextInput
                  value={birthday}
                  onChangeText={setBirthday}
                  placeholder="2022-05-15"
                  className="bg-gray-50 border border-gray-100 rounded-2xl px-5 py-3 text-gray-900"
                />
              </View>

              <TouchableOpacity
                onPress={handleAddPet}
                className="bg-primary-600 py-4 rounded-2xl items-center shadow-lg shadow-primary-300 mt-8"
              >
                <Text className="text-white text-lg font-semibold">Save Pet</Text>
              </TouchableOpacity>
            </View>
          </MotiView>
        </View>
      </Modal>
    </View>
  );
}
