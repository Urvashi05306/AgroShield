 import { DrawerNavigationProp } from '@react-navigation/drawer';
import { useNavigation } from '@react-navigation/native';
import { useRouter } from "expo-router";
import { Menu } from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import { Alert, Image, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { drawerRef } from '../_layout';

// 👇 Define your drawer param list for better type safety
type RootDrawerParamList = {
  Dashboard: undefined;
  Recommendation: undefined;
  Bot: undefined;
};

// 👇 Create a typed navigation prop for Drawer Navigation
type DashboardNavigationProp = DrawerNavigationProp<RootDrawerParamList, 'Dashboard'>;

const DashboardScreen: React.FC = () => {
  const navigation = useNavigation<DashboardNavigationProp>();
  const router = useRouter();

  const [username, setUsername] = useState("User"); // Default name until API loads

  const currentDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
    hour12: true,
  });

  // 👇 Fetch username from backend on component mount
  useEffect(() => {
    const fetchUsername = async () => {
      try {
        const email = "farmer1@example.com"; // Replace with email from login
        const response = await fetch(`http://localhost:5000/api/user?email=${encodeURIComponent(email)}`);
        
        // Check if response is OK
        if (!response.ok) {
          const text = await response.text();
          console.error("Failed to fetch username. Response:", text);
          return;
        }

        const data = await response.json();
        if (data.success && data.name) {
          setUsername(data.name);
        } else {
          console.warn("User not found:", data.message);
        }
      } catch (error) {
        console.error("Failed to fetch username:", error);
      }
    };

    fetchUsername();
  }, []);

  // 👇 API handlers for card buttons
  const handleViewDetails = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/iot-sensors");
      const data = await response.json();
      Alert.alert("IoT Sensor Data", JSON.stringify(data.data));
    } catch (error) {
      console.error(error);
      Alert.alert("Error", "Failed to fetch IoT sensor data.");
    }
  };

  const handleViewFullForecast = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/weather");
      const data = await response.json();
      Alert.alert("Weather Forecast", JSON.stringify(data.forecast));
    } catch (error) {
      console.error(error);
      Alert.alert("Error", "Failed to fetch weather forecast.");
    }
  };

  const handleViewAlert = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/alerts");
      const data = await response.json();
      Alert.alert("Critical Alerts", JSON.stringify(data.alerts));
    } catch (error) {
      console.error(error);
      Alert.alert("Error", "Failed to fetch alerts.");
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
      {/* Header */}
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 12, backgroundColor: '#fff' }}>
        <TouchableOpacity onPress={() => drawerRef.current?.openDrawer()}>
          <Menu size={24} color="#333" />
        </TouchableOpacity>
        <Text style={{ fontSize: 20, fontWeight: '600', color: '#333' }}>AgroShield</Text>
        <View style={{ width: 24 }} />
      </View>

      {/* Welcome Text */}
      <Text style={{ fontSize: 24, fontWeight: '600', color: '#333', paddingHorizontal: 16, paddingTop: 16 }}>
        Hello, {username}
      </Text>
      <Text style={{ fontSize: 14, color: '#666', paddingHorizontal: 16, paddingBottom: 16 }}>
        {currentDate}
      </Text>

      {/* Content */}
      <ScrollView style={{ flex: 1, paddingHorizontal: 16, paddingBottom: 16 }}>
        {/* IoT Sensor Data Card */}
        <View style={{ backgroundColor: '#fff', borderRadius: 12, padding: 16, marginBottom: 16, elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4 }}>
          <View style={{ height: 250, backgroundColor: '#E8F5E9', borderRadius: 8, marginBottom: 12, overflow: 'hidden' }}>
            <Image source={require('../../assets/images/dashboard_img1.png')} style={{ width: '100%', height: '100%', resizeMode: 'cover' }} />
          </View>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
            <Text style={{ fontSize: 18, fontWeight: '600', color: '#333' }}>IoT Sensor Data</Text>
            <TouchableOpacity onPress={handleViewDetails} style={{ backgroundColor: '#22c55e', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 16 }}>
              <Text style={{ color: '#fffff', fontSize: 12, fontWeight: '500' }}>View Details</Text>
            </TouchableOpacity>
          </View>
          <Text style={{ fontSize: 14, color: '#666' }}>Live data from your farm</Text>
        </View>

        {/* Weather Forecast Card */}
        <View style={{ backgroundColor: '#fff', borderRadius: 12, padding: 16, marginBottom: 16, elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4 }}>
          <View style={{ height: 250, backgroundColor: '#E3F2FD', borderRadius: 8, marginBottom: 12, overflow: 'hidden' }}>
            <Image source={require('../../assets/images/dashboard_img2.png')} style={{ width: '100%', height: '100%', resizeMode: 'cover' }} />
          </View>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
            <Text style={{ fontSize: 18, fontWeight: '600', color: '#333' }}>Weather Forecast</Text>
            <TouchableOpacity onPress={handleViewFullForecast} style={{ backgroundColor: '#22c55e', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 16 }}>
              <Text style={{ color: '#fffff', fontSize: 12, fontWeight: '500' }}>View Full Forecast</Text>
            </TouchableOpacity>
          </View>
          <Text style={{ fontSize: 14, color: '#666' }}>Current conditions and 3-day outlook</Text>
        </View>

        {/* Critical Alert Card */}
        <View style={{ backgroundColor: '#fff', borderRadius: 12, padding: 16, marginBottom: 16, elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4 }}>
          <View style={{ height: 250, backgroundColor: '#E3F2FD', borderRadius: 8, marginBottom: 12, overflow: 'hidden' }}>
            <Image source={require('../../assets/images/dashboard_img3.png')} style={{ width: '100%', height: '100%', resizeMode: 'cover' }} />
          </View>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
            <Text style={{ fontSize: 18, fontWeight: '600', color: '#333' }}>Critical Alert</Text>
            <TouchableOpacity onPress={handleViewAlert} style={{ backgroundColor: '#22c55e', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 16 }}>
              <Text style={{ color: '#fffff', fontSize: 12, fontWeight: '500' }}>View Alert</Text>
            </TouchableOpacity>
          </View>
          <Text style={{ fontSize: 14, color: '#666' }}>Alert: Soil moisture is critically low. Irrigation recommended.</Text>
        </View>

        {/* Action Buttons */}
        <View style={{ flexDirection: 'row', gap: 12, paddingBottom: 70}}>
          <TouchableOpacity style={{ flex: 1, backgroundColor: '#22c55e', padding: 12, borderRadius: 8, alignItems: 'center' }} onPress={() => router.replace("/screens/Recommendation")}>
            <Text style={{ color: '#fffff', fontSize: 15, fontWeight: '500', textAlign: 'center' }}>Get Crop Recommendation</Text>
          </TouchableOpacity>
          <TouchableOpacity style={{ flex: 1, backgroundColor: '#F1F1F1', padding: 12, borderRadius: 8, alignItems: 'center' }} onPress={() => router.replace("/screens/Bot")}>
            <Text style={{ color: '#333', fontSize: 14, fontWeight: '500' }}>Ask FarmBot</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default DashboardScreen;
