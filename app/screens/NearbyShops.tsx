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
}

export default function NearbyShops() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [shops, setShops] = useState<Shop[]>([]);
  const [filteredShops, setFilteredShops] = useState<Shop[]>([]);
  const [loading, setLoading] = useState(true);
  const [userLocation, setUserLocation] = useState({
    latitude: 28.6139, // Default to Delhi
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

  // Get user's current location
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

      // Fetch nearby shops based on location
      fetchNearbyShops(latitude, longitude);
    } catch (error) {
      console.error('Error getting location:', error);
      // Use default location and fetch shops
      fetchNearbyShops(userLocation.latitude, userLocation.longitude);
    }
  };

  // Fetch nearby shops from API
  const fetchNearbyShops = async (lat: number, lng: number) => {
    try {
      setLoading(true);
      
      // Mock API call - replace with your actual endpoint
      const mockShops: Shop[] = [
        {
          id: '1',
          name: 'Green Field Agri Supplies',
          type: 'Agricultural Supply',
          latitude: lat + 0.01,
          longitude: lng + 0.01,
          address: '123 Farm Road, Agricultural Zone',
          rating: 4.5,
          distance: 1.2,
          phone: '+91 9876543210',
          image: 'https://images.unsplash.com/photo-1589923188651-268a35c0f5b6?w=400'
        },
        {
          id: '2',
          name: 'Crop Care Fertilizers',
          type: 'Fertilizer',
          latitude: lat - 0.008,
          longitude: lng + 0.015,
          address: '456 Crop Street, Fertilizer Market',
          rating: 4.2,
          distance: 2.1,
          phone: '+91 9876543211',
          image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400'
        },
        {
          id: '3',
          name: 'Farm Equipment Hub',
          type: 'Equipment',
          latitude: lat + 0.012,
          longitude: lng - 0.005,
          address: '789 Tool Avenue, Equipment Center',
          rating: 4.7,
          distance: 1.8,
          phone: '+91 9876543212',
          image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400'
        },
        {
          id: '4',
          name: 'Seed Master',
          type: 'Seeds',
          latitude: lat - 0.005,
          longitude: lng - 0.012,
          address: '321 Seed Plaza, Seed Market',
          rating: 4.3,
          distance: 2.5,
          phone: '+91 9876543213',
          image: 'https://images.unsplash.com/photo-1595341888016-a392ef81b7de?w=400'
        },
        {
          id: '5',
          name: 'Pest Control Solutions',
          type: 'Pesticides',
          latitude: lat + 0.015,
          longitude: lng + 0.008,
          address: '654 Protection Road, Pest Control Area',
          rating: 4.6,
          distance: 1.5,
          phone: '+91 9876543214',
          image: 'https://images.unsplash.com/photo-1589923188651-268a35c0f5b6?w=400'
        }
      ];

      setShops(mockShops);
      setFilteredShops(mockShops);
    } catch (error) {
      console.error('Error fetching shops:', error);
      Alert.alert('Error', 'Failed to load nearby shops');
    } finally {
      setLoading(false);
    }
  };

  // Search and filter shops
  const handleSearch = (query: string) => {
    setSearchQuery(query);
    
    let filtered = shops;
    
    // Filter by search query
    if (query) {
      filtered = filtered.filter(shop => 
        shop.name.toLowerCase().includes(query.toLowerCase()) ||
        shop.type.toLowerCase().includes(query.toLowerCase()) ||
        shop.address.toLowerCase().includes(query.toLowerCase())
      );
    }
    
    // Filter by category
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(shop => shop.type === selectedCategory);
    }
    
    setFilteredShops(filtered);
  };

  // Filter by category
  const handleCategorySelect = (category: string) => {
    setSelectedCategory(category);
    
    let filtered = shops;
    
    if (category !== 'All') {
      filtered = filtered.filter(shop => shop.type === category);
    }
    
    if (searchQuery) {
      filtered = filtered.filter(shop => 
        shop.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        shop.address.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    setFilteredShops(filtered);
  };

  // Focus map on shop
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

  // Navigate to shop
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

  // Call shop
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
      {/* Header */}
      <View className="bg-white pt-12 px-4 pb-4 border-b border-gray-100">
        <View className="px-4 py-3 flex-row justify-center items-center">
          <Text className="text-gray-800 text-center" style={{ fontSize: 18, fontWeight: '600' }}>
            Nearby Farmer Shops
          </Text>
        </View>

        {/* Search Bar */}
        <View className="flex-row items-center bg-[#ECF0F1] rounded-xl px-4 py-2">
          <Search size={20} color="#7F8C8D" />
          <TextInput
            className="flex-1 ml-2 text-base text-[#2C3E50]"
            placeholder="Search for shops, products..."
            placeholderTextColor="#7F8C8D"
            value={searchQuery}
            onChangeText={handleSearch}
          />
        </View>
      </View>

      {/* Categories */}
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

      {/* Map View */}
      <View className="flex-1">
        <MapView
          ref={mapRef}
          style={{ flex: 1 }}
          provider={PROVIDER_GOOGLE}
          initialRegion={userLocation}
          showsUserLocation={true}
          showsMyLocationButton={true}
        >
          {/* User Location */}
          <Marker
            coordinate={{
              latitude: userLocation.latitude,
              longitude: userLocation.longitude,
            }}
            title="Your Location"
            pinColor="#3498DB"
          />

          {/* Shop Markers */}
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

      {/* REMOVED: Results Count - This section has been removed */}

      {/* Shop Details Modal */}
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