import { ChevronDown, Search } from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Dimensions,
  Image,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

// 🔹 Change this to your computer’s local IP (not localhost!)
const BASE_URL = 'http://localhost:5000'; // <-- replace with your IPv4

interface ProduceItem {
  id: string | number;
  name: string;
  description: string;
  image: string;
}

export default function MarketplaceScreen() {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [featuredProduce, setFeaturedProduce] = useState<ProduceItem[]>([]);
  const [nearbyListings, setNearbyListings] = useState<ProduceItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchMarketplaceData = async () => {
      try {
        const response = await fetch(`${BASE_URL}/api/marketplace`);
        const data = await response.json();

        setFeaturedProduce(data.featuredProduce || []);
        setNearbyListings(data.nearbyListings || []);
      } catch (error) {
        console.error('Error fetching marketplace data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchMarketplaceData();
  }, []);

  const FilterButton = ({ label }: { label: string }) => (
    <TouchableOpacity
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 8,
        marginRight: 8,
        borderRadius: 12,
        backgroundColor: '#F3F4F6',
      }}
    >
      <Text style={{ color: '#1F2937', fontWeight: '500', marginRight: 4 }}>{label}</Text>
      <ChevronDown size={16} color="#1F2937" />
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: 'white' }}>
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <ActivityIndicator size="large" color="#22C55E" />
          <Text style={{ marginTop: 10, color: '#6B7280' }}>Loading marketplace...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: 'white' }}>
      {/* Header */}
      <View style={{ paddingTop: 20, paddingHorizontal: 16, backgroundColor: 'white' }}>
        <View style={{ alignItems: 'center' }}>
          <Text style={{ fontSize: 20, fontWeight: '600', color: '#1F2937', marginBottom: 16 }}>
            Marketplace
          </Text>
        </View>

        {/* Search Bar */}
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            backgroundColor: '#F3F4F6',
            borderRadius: 25,
            paddingHorizontal: 16,
            paddingVertical: 8,
            marginBottom: 16,
          }}
        >
          <Search size={20} color="#6B7280" />
          <TextInput
            style={{
              flex: 1,
              marginLeft: 8,
              fontSize: 16,
              color: '#1F2937',
            }}
            placeholder="Search for produce"
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor="#6B7280"
          />
        </View>

        {/* Filters */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={{ flexDirection: 'row', marginBottom: 16 }}
        >
          <FilterButton label="Category" />
          <FilterButton label="Location" />
          <FilterButton label="Price" />
        </ScrollView>
      </View>

      {/* Main Content */}
      <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
        {/* Featured Produce */}
        <View style={{ paddingHorizontal: 16, paddingVertical: 16 }}>
          <Text style={{ fontSize: 18, fontWeight: '600', color: '#1F2937', marginBottom: 16 }}>
            Featured Produce
          </Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ maxHeight: 192 }}>
            {featuredProduce.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={{
                  marginRight: 16,
                  borderRadius: 16,
                  overflow: 'hidden',
                  width: width * 0.4,
                }}
              >
                <Image
                  source={{ uri: item.image }}
                  style={{ width: width * 0.4, height: 140, borderRadius: 16 }}
                />
                <View style={{ marginTop: 8, marginLeft: 8 }}>
                  <Text style={{ color: '#1F2937', fontWeight: '500' }}>{item.name}</Text>
                  <Text style={{ color: '#6B7280', fontSize: 14 }}>{item.description}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Nearby Listings */}
        <View style={{ paddingHorizontal: 16, paddingBottom: 35 }}>
          <Text style={{ fontSize: 18, fontWeight: '600', color: '#1F2937', marginBottom: 16 }}>
            Nearby Listings
          </Text>
          {nearbyListings.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                marginBottom: 16,
                backgroundColor: 'white',
                borderRadius: 12,
                overflow: 'hidden',
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 1 },
                shadowOpacity: 0.1,
                shadowRadius: 2,
                elevation: 2,
              }}
            >
              <Image
                source={{ uri: item.image }}
                style={{ width: 80, height: 80, borderRadius: 12 }}
              />
              <View style={{ flex: 1, marginLeft: 12 }}>
                <Text style={{ color: '#1F2937', fontWeight: '500', fontSize: 16 }}>{item.name}</Text>
                <Text style={{ color: '#6B7280' }}>{item.description}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
