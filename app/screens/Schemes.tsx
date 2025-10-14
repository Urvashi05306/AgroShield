import { Leaf, Search, Shield, Sprout, Truck } from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const BASE_URL = 'http://localhost:5000';

interface Scheme {
  id: string;
  name: string;
  description: string;
  icon: string;
  iconColor: string;
  bgColor: string;
}

export default function Schemes() {
  const [schemes, setSchemes] = useState<Scheme[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  const fetchSchemes = async (search = '') => {
    try {
      const url = `${BASE_URL}/api/schemes${search ? `?search=${encodeURIComponent(search)}` : ''}`;
      const response = await fetch(url);
      const data = await response.json();
      setSchemes(data.schemes || []);
    } catch (error) {
      console.error('Error fetching schemes:', error);
      setSchemes([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSchemes();
  }, []);

  const handleSearch = (text: string) => {
    setSearchQuery(text);
    fetchSchemes(text);
  };

  const getIconComponent = (iconName: string, color: string) => {
    switch (iconName) {
      case 'Sprout':
        return <Sprout size={24} color={color} />;
      case 'Shield':
        return <Shield size={24} color={color} />;
      case 'Leaf':
        return <Leaf size={24} color={color} />;
      case 'Truck':
        return <Truck size={24} color={color} />;
      default:
        return <Sprout size={24} color={color} />;
    }
  };

  if (loading) {
    return (
      <SafeAreaView className="flex-1 bg-white justify-center items-center">
        <ActivityIndicator size="large" color="#22c55e" />
        <Text className="mt-2 text-gray-600">Loading schemes...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* Header */}
      <View className="px-4 py-3 flex-row justify-center items-center border-b border-gray-100">
        <Text className="text-gray-800 text-center" style={{ fontSize: 18, fontWeight: '600' }}>
          Government Schemes
        </Text>
      </View>

      {/* Search Bar */}
      <View className="p-4 bg-slate-50">
        <View className="flex-row items-center bg-white rounded-lg px-3 py-2">
          <Search size={20} color="#64748b" />
          <TextInput
            className="flex-1 ml-2 text-base text-slate-800"
            placeholder="Search for schemes"
            placeholderTextColor="#64748b"
            value={searchQuery}
            onChangeText={handleSearch}
          />
        </View>
      </View>

      {/* Schemes List */}
      <ScrollView className="flex-1">
        <Text className="px-4 py-3 text-base font-medium text-slate-800">
          Browse Schemes
        </Text>

        {schemes.map((scheme) => (
          <TouchableOpacity 
            key={scheme.id}
            className="flex-row items-center px-4 py-3 border-b border-slate-100"
          >
            <View 
              className="w-10 h-10 rounded-full items-center justify-center"
              style={{ backgroundColor: scheme.bgColor }}
            >
              {getIconComponent(scheme.icon, scheme.iconColor)}
            </View>
            <View className="ml-3 flex-1">
              <Text className="text-base font-medium text-slate-800">
                {scheme.name}
              </Text>
              <Text className="text-sm text-slate-500 mt-1">
                {scheme.description}
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}