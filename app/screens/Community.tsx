import { Plus, Search } from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Image, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const BASE_URL = 'http://localhost:5000'; // Your backend URL

// Define TypeScript interfaces
interface Author {
  id: string;
  name: string;
  avatar: string;
}

interface CommunityPost {
  id: string;
  title: string;
  replies: number;
  timeAgo: string;
  author: Author;
}

export default function Community() {
  const [posts, setPosts] = useState<CommunityPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  // Fetch posts from API
  const fetchPosts = async (search = '') => {
    try {
      const url = `${BASE_URL}/api/community/posts${search ? `?search=${encodeURIComponent(search)}` : ''}`;
      const response = await fetch(url);
      const data = await response.json();
      setPosts(data.posts);
    } catch (error) {
      console.error('Error fetching posts:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleSearch = (text: string) => {
    setSearchQuery(text);
    // Debounce search or implement search on submit
  };

  const handleRefresh = () => {
    setRefreshing(true);
    fetchPosts(searchQuery);
  };

  const renderPost = ({ item }: { item: CommunityPost }) => (
    <TouchableOpacity 
      className="flex-row items-center px-4 py-3 border-b border-gray-100"
      accessibilityRole="button"
      accessibilityLabel={`Post: ${item.title}`}
    >
      <Image
        source={{ uri: item.author.avatar }}
        className="w-10 h-10 rounded-full"
        accessibilityLabel={`${item.author.name}'s avatar`}
      />
      <View className="flex-1 ml-3">
        <Text className="text-[15px] font-medium text-gray-800" numberOfLines={1}>
          {item.title}
        </Text>
        <View className="flex-row items-center mt-1">
          <Text className="text-sm text-gray-500">
            {item.replies} replies • {item.timeAgo}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <SafeAreaView className="flex-1 bg-white justify-center items-center">
        <ActivityIndicator size="large" color="#22c55e" />
        <Text className="mt-2 text-gray-600">Loading posts...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* Header */}
      <View className="px-4 py-3 flex-row items-center border-b border-gray-100">
        <View className="flex-1 items-center">
          <Text className="text-gray-800" style={{ fontSize: 18, fontWeight: '600' }}>
            Community
          </Text>
        </View>
        <TouchableOpacity
          className="p-2"
          accessibilityRole="button"
          accessibilityLabel="Create new post" 
        >
          <Plus size={24} color="#22c55e" />
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      <View className="px-4 py-3">
        <View className="flex-row items-center bg-gray-50 rounded-full px-4 py-2">
          <Search size={20} color="#64748b" />
          <TextInput
            className="flex-1 ml-2 text-base text-gray-800"
            placeholder="Search posts"
            placeholderTextColor="#64748b"
            value={searchQuery}
            onChangeText={handleSearch}
            onSubmitEditing={() => fetchPosts(searchQuery)}
            accessibilityLabel="Search posts input field"
          />
        </View>
      </View>

      {/* Posts List */}
      <FlatList
        data={posts}
        renderItem={renderPost}
        keyExtractor={(item: CommunityPost) => item.id}
        className="flex-1"
        showsVerticalScrollIndicator={false}
        refreshing={refreshing}
        onRefresh={handleRefresh}
        accessibilityLabel="Community posts list"
        ListEmptyComponent={
          <View className="flex-1 justify-center items-center py-10">
            <Text className="text-gray-500 text-lg">No posts found</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}