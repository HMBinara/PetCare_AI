import { differenceInMonths, differenceInYears } from 'date-fns';
import { Cat, Dog, Info, Trash2 } from 'lucide-react-native';
import { MotiView } from 'moti';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

interface Pet {
  id: string;
  name: string;
  type: string;
  breed: string;
  birthday: string;
}

interface PetCardProps {
  pet: Pet;
  onDelete?: (id: string) => void;
}

export const PetCard = ({ pet, onDelete }: PetCardProps) => {
  const calculateAge = (birthday: string) => {
    try {
      const birthDate = new Date(birthday);
      const now = new Date();
      const years = differenceInYears(now, birthDate);
      const months = differenceInMonths(now, birthDate) % 12;

      if (years > 0) {
        return `${years} ${years === 1 ? 'year' : 'years'} ${months > 0 ? `${months} mon` : ''}`;
      }
      return `${months} ${months === 1 ? 'month' : 'months'}`;
    } catch (e) {
      return 'Unknown age';
    }
  };

  return (
    <MotiView
      from={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-white rounded-3xl p-4 mr-4 mb-4 border border-gray-100 shadow-sm flex-row items-center w-full"
    >
      <View className="w-16 h-16 bg-primary-100 rounded-2xl items-center justify-center mr-4">
        {pet.type.toLowerCase() === 'dog' ? (
          <Dog size={32} color="#8b5cf6" />
        ) : (
          <Cat size={32} color="#8b5cf6" />
        )}
      </View>
      <View className="flex-1">
        <Text className="text-xl font-bold text-gray-900">{pet.name}</Text>
        <Text className="text-gray-500">{pet.breed || pet.type}</Text>
        <View className="flex-row items-center mt-1">
          <Info size={14} color="#9ca3af" className="mr-1" />
          <Text className="text-primary-600 font-medium text-xs">{calculateAge(pet.birthday)} old</Text>
        </View>
      </View>
      {onDelete && (
        <TouchableOpacity onPress={() => onDelete(pet.id)} className="p-2">
          <Trash2 size={20} color="#ef4444" />
        </TouchableOpacity>
      )}
    </MotiView>
  );
};
