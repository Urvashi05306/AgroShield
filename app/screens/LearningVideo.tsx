import { Bug, Droplet, Leaf, Search, TrendingUp } from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Image, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';

const BASE_URL = 'http://localhost:5000';

interface FeaturedVideo {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
}

interface Category {
  id: string;
  name: string;
  icon: string;
  iconColor: string;
  bgColor: string;
}

export default function LearningVideoScreen() {
  const [featuredVideos, setFeaturedVideos] = useState<FeaturedVideo[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  const fetchData = async () => {
    try {
      const [featuredResponse, categoriesResponse] = await Promise.all([
        fetch(`${BASE_URL}/api/learning/featured`),
        fetch(`${BASE_URL}/api/learning/categories`)
      ]);

      const featuredData = await featuredResponse.json();
      const categoriesData = await categoriesResponse.json();

      setFeaturedVideos(featuredData.featuredVideos || []);
      setCategories(categoriesData.categories || []);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const getIconComponent = (iconName: string, color: string) => {
    switch (iconName) {
      case 'Leaf':
        return <Leaf size={20} color={color} />;
      case 'Bug':
        return <Bug size={20} color={color} />;
      case 'Droplet':
        return <Droplet size={20} color={color} />;
      case 'TrendingUp':
        return <TrendingUp size={20} color={color} />;
      default:
        return <Leaf size={20} color={color} />;
    }
  };

  if (loading) {
    return (
      <View className="flex-1 bg-white justify-center items-center">
        <ActivityIndicator size="large" color="#22c55e" />
        <Text className="mt-2 text-gray-600">Loading videos...</Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-white">
      {/* Header */}
      <View className="px-4 pt-12 pb-4 bg-white">
        <View className="px-4 py-3 flex-row justify-center items-center border-b border-gray-100">
          <Text className="text-gray-800 text-center" style={{ fontSize: 18, fontWeight: '600' }}>
            Learning Videos
          </Text>
        </View>
        
        {/* Search Bar */}
        <View className="mt-4 flex-row items-center bg-gray-50 rounded-xl px-4 py-2">
          <Search size={20} color="#6B7280" />
          <TextInput
            className="flex-1 ml-2 text-base text-gray-900"
            placeholder="Search videos"
            placeholderTextColor="#9CA3AF"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>

      <ScrollView className="flex-1">
        {/* Featured Section */}
        <View className="px-4 py-4">
          <Text className="text-lg font-semibold text-gray-900 mb-3">Featured</Text>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            className="max-h-55"
          >
            {featuredVideos.map((video) => (
              <TouchableOpacity key={video.id} className="mr-4 w-72">
                <View className="rounded-xl overflow-hidden bg-white shadow-sm">
                  <Image
                    source={{ uri: video.thumbnail }}
                    className="w-full h-32"
                    style={{ width: 288, height: 128 }}
                  />
                  <View className="p-3">
                    <Text className="text-base font-semibold text-gray-900">
                      {video.title}
                    </Text>
                    <Text className="text-sm text-gray-600">
                      {video.description}
                    </Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Categories Section */}
        <View className="px-4 py-4">
          <Text className="text-lg font-semibold text-gray-900 mb-3">Categories</Text>
          <View className="flex-row flex-wrap gap-4">
            {categories.map((category) => (
              <TouchableOpacity key={category.id} className="basis-[47%]">
                <View className="p-4 bg-white rounded-xl border border-gray-100 shadow-sm">
                  <View 
                    className="w-10 h-10 rounded-full items-center justify-center mb-3"
                    style={{ backgroundColor: category.bgColor }}
                  >
                    {getIconComponent(category.icon, category.iconColor)}
                  </View>
                  <Text className="text-base font-medium text-gray-900">
                    {category.name}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}