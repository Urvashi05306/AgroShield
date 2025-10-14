import { MapPin, Search } from 'lucide-react-native';
import React, { useState } from 'react';
import { Image, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function NearbyShops() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = [
    'All',
    'Agricultural Supply',
    'Fertilizer',
    'Equipment',
    'Seeds'
  ];

  // Mock data for the map image
  const mapImageUrl = 'https://your-map-service.com/map.png'; // This would be replaced with actual map integration

  return (
    <View className="flex-1 bg-white">
      {/* Header */}
      <View className="bg-white pt-12 px-4 pb-4 border-b border-gray-100">
        <View className="px-4 py-3 flex-row justify-center items-center border-b border-gray-100">
          
          <Text className="text-gray-800 text-center" style={{ fontSize: 18, fontWeight: '600' }}>
                          Nearby Farmer Shops
                        </Text>
        </View>

        {/* Search Bar */}
        <View className="flex-row items-center bg-[#ECF0F1] rounded-xl px-4 py-2">
          <Search size={20} color="#7F8C8D" />
          <TextInput
            className="flex-1 ml-2 text-base text-[#2C3E50]"
            placeholder="Search for shops"
            placeholderTextColor="#7F8C8D"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>

      {/* Categories */}
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        className="max-h-12 border-b border-gray-100"
      >
        <View className="flex-row px-2 py-2">
          {categories.map((category) => (
            <TouchableOpacity
              key={category}
              onPress={() => setSelectedCategory(category)}
              className={`px-4 py-1 rounded-full mx-1 ${
                selectedCategory === category 
                ? 'bg-[#3498DB]' 
                : 'bg-[#ECF0F1]'
              }`}
            >
              <Text
                className={`${
                  selectedCategory === category 
                  ? 'text-white' 
                  : 'text-[#2C3E50]'
                } font-medium`}
              >
                {category}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* Map View */}
      <View className="flex-1 bg-[#ECF0F1]">
        <Image
          source={{ uri: mapImageUrl }}
          className="w-full h-full"
          resizeMode="cover"
        />
        
        {/* Example Shop Marker */}
        <View className="absolute top-1/4 left-1/4">
          <View className="items-center">
            <MapPin size={32} color="#3498DB" />
            <View className="bg-white rounded-lg p-2 shadow-sm">
              <Text className="text-sm font-medium text-[#2C3E50]">
                Sun Oak Supplies
              </Text>
              <Text className="text-xs text-[#7F8C8D]">
                Agricultural Supply
              </Text>
            </View>
          </View>
        </View>
      </View>

      {/* Bottom Search Bar */}
      <View className="absolute bottom-8 left-4 right-4">
        <View className="bg-white rounded-xl shadow-lg px-4 py-3">
          <TextInput
            className="text-base text-[#2C3E50]"
            placeholder="Search for shops"
            placeholderTextColor="#7F8C8D"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>
    </View>
  );
}