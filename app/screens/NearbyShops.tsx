import * as Linking from 'expo-linking';
import * as Location from 'expo-location';
import { MapPin, Search } from 'lucide-react-native';
import React, { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Image,
  Modal,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';

interface Shop {
  id: string;
  name: string;
  type: string;
  latitude: number;
  longitude: number;
  address: string;
  rating: number;
  distance: number;
  phone: string;
  image: string;
  products?: string[];
  hours?: string;
  description?: string;
}

const API_BASE_URL = 'http://localhost:5000/api';

export default function NearbyShops() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [shops, setShops] = useState<Shop[]>([]);
  const [filteredShops, setFilteredShops] = useState<Shop[]>([]);
  const [loading, setLoading] = useState(true);
  const [apiLoading, setApiLoading] = useState(false);
  const [userLocation, setUserLocation] = useState({
    latitude: 28.6139, 
    longitude: 77.2090,
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421,
  });
  const [selectedShop, setSelectedShop] = useState<Shop | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const mapRef = useRef<MapView>(null);

  const categories = [
    'All',
    'Agricultural Supply',
    'Fertilizer',
    'Equipment',
    'Seeds',
    'Pesticides'
  ];

 const fetchNearbyShopsFromAPI = async (latitude: number, longitude: number, category: string = 'All') => {
  try {
    setApiLoading(true);
    
    const params = new URLSearchParams({
      latitude: latitude.toString(),
      longitude: longitude.toString(),
      radius: '20',
      ...(category !== 'All' && { category })
    });

    const response = await fetch(`${API_BASE_URL}/nearby?${params}`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    
    if (data.success) {
      return data.data;
    } else {
      throw new Error(data.error || 'Failed to fetch shops');
    }
  } catch (error) {
    console.error('Error fetching shops from API:', error);
    throw error;
  } finally {
    setApiLoading(false);
  }
};

const searchShopsFromAPI = async (query: string, category: string = 'All') => {
  try {
    setApiLoading(true);
    
    const params = new URLSearchParams({
      q: query,
      ...(category !== 'All' && { category }),
      latitude: userLocation.latitude.toString(),
      longitude: userLocation.longitude.toString()
    });

    const response = await fetch(`${API_BASE_URL}/search?${params}`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    
    if (data.success) {
      return data.data;
    } else {
      throw new Error(data.error || 'Failed to search shops');
    }
  } catch (error) {
    console.error('Error searching shops from API:', error);
    throw error;
  } finally {
    setApiLoading(false);
  }
};

  const getUserLocation = async () => {
    try {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission denied', 'Location permission is required for this feature');
        return;
      }

      let location = await Location.getCurrentPositionAsync({});
      const { latitude, longitude } = location.coords;
      
      setUserLocation({
        latitude,
        longitude,
        latitudeDelta: 0.0922,
        longitudeDelta: 0.0421,
      });

      await fetchNearbyShops(latitude, longitude);
    } catch (error) {
      console.error('Error getting location:', error);
      await fetchNearbyShops(userLocation.latitude, userLocation.longitude);
    }
  };

  const fetchNearbyShops = async (lat: number, lng: number) => {
    try {
      setLoading(true);
      
      const shopsData = await fetchNearbyShopsFromAPI(lat, lng);
      
      setShops(shopsData);
      setFilteredShops(shopsData);
    } catch (error) {
      console.error('Error fetching shops:', error);
      Alert.alert('Error', 'Failed to load nearby shops');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (query: string) => {
    setSearchQuery(query);
    
    if (query.trim() === '') {
      let filtered = shops;
      if (selectedCategory !== 'All') {
        filtered = filtered.filter(shop => shop.type === selectedCategory);
      }
      setFilteredShops(filtered);
      return;
    }

    try {
      const searchResults = await searchShopsFromAPI(query, selectedCategory);
      setFilteredShops(searchResults);
    } catch (error) {
      console.error('Search error:', error);
      Alert.alert('Error', 'Failed to search shops');
    }
  };
const handleCategorySelect = async (category: string) => {
  setSelectedCategory(category);

  try {
    setApiLoading(true);

    let shopsData;

    if (category === 'All') {
      shopsData = await fetchNearbyShopsFromAPI(
        userLocation.latitude,
        userLocation.longitude
      );
    } else if (searchQuery.trim() === '') {
      shopsData = await fetchNearbyShopsFromAPI(
        userLocation.latitude,
        userLocation.longitude,
        category
      );
    } else {
      shopsData = await searchShopsFromAPI(searchQuery, category);
    }

    setFilteredShops(shopsData);
  } catch (error) {
    console.error('Category filter error:', error);
    Alert.alert('Error', 'Failed to filter shops');
  } finally {
    setApiLoading(false);
  }
};


  const focusOnShop = (shop: Shop) => {
    mapRef.current?.animateToRegion({
      latitude: shop.latitude,
      longitude: shop.longitude,
      latitudeDelta: 0.01,
      longitudeDelta: 0.01,
    }, 1000);
    
    setSelectedShop(shop);
    setModalVisible(true);
  };

  const navigateToShop = (shop: Shop) => {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${shop.latitude},${shop.longitude}`;
    Alert.alert(
      'Navigate',
      `Open directions to ${shop.name} in Google Maps?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Open', onPress: () => Linking.openURL(url) }
      ]
    );
  };

  const callShop = (phone: string) => {
    const url = `tel:${phone}`;
    Linking.openURL(url);
  };

  useEffect(() => {
    getUserLocation();
  }, []);

  if (loading) {
    return (
      <View className="flex-1 bg-white justify-center items-center">
        <ActivityIndicator size="large" color="#3498DB" />
        <Text className="mt-2 text-gray-600">Finding nearby shops...</Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-white">
      <View className="bg-white pt-12 px-4 pb-4 border-b border-gray-100">
        <View className="px-4 py-3 flex-row justify-center items-center">
          <Text className="text-gray-800 text-center" style={{ fontSize: 18, fontWeight: '600' }}>
            Nearby Farmer Shops
          </Text>
        </View>

        <View className="flex-row items-center bg-[#ECF0F1] rounded-xl px-4 py-2">
          <Search size={20} color="#7F8C8D" />
          <TextInput
            className="flex-1 ml-2 text-base text-[#2C3E50]"
            placeholder="Search for shops, products..."
            placeholderTextColor="#7F8C8D"
            value={searchQuery}
            onChangeText={handleSearch}
          />
          {apiLoading && (
            <ActivityIndicator size="small" color="#3498DB" />
          )}
        </View>
      </View>

      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        className="max-h-12 border-b border-gray-100 bg-white"
      >
        <View className="flex-row px-2 py-2">
          {categories.map((category) => (
            <TouchableOpacity
              key={category}
              onPress={() => handleCategorySelect(category)}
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
                } font-medium text-sm`}
              >
                {category}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      <View className="flex-1">
        <MapView
          ref={mapRef}
          style={{ flex: 1 }}
          provider={PROVIDER_GOOGLE}
          initialRegion={userLocation}
          showsUserLocation={true}
          showsMyLocationButton={true}
        >
          <Marker
            coordinate={{
              latitude: userLocation.latitude,
              longitude: userLocation.longitude,
            }}
            title="Your Location"
            pinColor="#3498DB"
          />

          {filteredShops.map((shop) => (
            <Marker
              key={shop.id}
              coordinate={{
                latitude: shop.latitude,
                longitude: shop.longitude,
              }}
              title={shop.name}
              description={shop.type}
              onPress={() => focusOnShop(shop)}
            >
              <View className="items-center">
                <MapPin size={32} color="#E74C3C" />
                <View className="bg-white rounded-lg p-2 shadow-sm -mt-1">
                  <Text className="text-xs font-medium text-[#2C3E50]">
                    {shop.name}
                  </Text>
                </View>
              </View>
            </Marker>
          ))}
        </MapView>
      </View>

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View className="flex-1 justify-end bg-black/50">
          <View className="bg-white rounded-t-3xl p-6 max-h-3/4">
            {selectedShop && (
              <>
                <View className="flex-row justify-between items-start mb-4">
                  <View className="flex-1">
                    <Text className="text-xl font-bold text-[#2C3E50] mb-1">
                      {selectedShop.name}
                    </Text>
                    <Text className="text-[#3498DB] font-medium mb-2">
                      {selectedShop.type}
                    </Text>
                    <View className="flex-row items-center">
                      <Text className="text-yellow-500">★</Text>
                      <Text className="text-gray-600 ml-1">
                        {selectedShop.rating} • {selectedShop.distance} km away
                      </Text>
                    </View>
                  </View>
                  <TouchableOpacity 
                    onPress={() => setModalVisible(false)}
                    className="p-2"
                  >
                    <Text className="text-2xl text-gray-400">×</Text>
                  </TouchableOpacity>
                </View>

                <Image
                  source={{ uri: selectedShop.image }}
                  className="w-full h-40 rounded-lg mb-4"
                  resizeMode="cover"
                />

                <Text className="text-gray-600 mb-2">
                  📍 {selectedShop.address}
                </Text>
                <Text className="text-gray-600 mb-4">
                  📞 {selectedShop.phone}
                </Text>

                {selectedShop.products && (
                  <View className="mb-4">
                    <Text className="font-medium text-[#2C3E50] mb-2">
                      Products Available:
                    </Text>
                    <View className="flex-row flex-wrap">
                      {selectedShop.products.map((product, index) => (
                        <View key={index} className="bg-[#ECF0F1] rounded-full px-3 py-1 mr-2 mb-2">
                          <Text className="text-sm text-[#2C3E50]">{product}</Text>
                        </View>
                      ))}
                    </View>
                  </View>
                )}

                <View className="flex-row space-x-3">
                  <TouchableOpacity 
                    className="flex-1 bg-[#3498DB] rounded-lg py-3 items-center"
                    onPress={() => navigateToShop(selectedShop)}
                  >
                    <Text className="text-white font-medium">Get Directions</Text>
                  </TouchableOpacity>
                  <TouchableOpacity 
                    className="flex-1 bg-[#2ECC71] rounded-lg py-3 items-center"
                    onPress={() => callShop(selectedShop.phone)}
                  >
                    <Text className="text-white font-medium">Call Now</Text>
                  </TouchableOpacity>
                </View>
              </>
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
}