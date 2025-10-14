import { useRouter, useSegments } from 'expo-router';
import {
  Bot,
  Bug,
  Building2,
  Calendar,
  Home,
  Info,
  Leaf,
  LogOut,
  MapPin,
  Shield,
  ShoppingBag,
  User,
  Users,
  Video
} from 'lucide-react-native';
import React from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';

interface SidebarScreenProps {
  onClose?: () => void;
}

export default function SidebarScreen({ onClose }: SidebarScreenProps) {
  const router = useRouter();
  const segments = useSegments();
  const currentRoute = segments[segments.length - 1];

  const menuItems = [
    { icon: Home, label: 'Dashboard', screen: '/screens/Dashboard' },
    { icon: Leaf, label: 'Crop Recommendation', screen: '/screens/Recommendation' },
    { icon: Bot, label: 'FarmBot', screen: '/screens/Bot' },
    { icon: ShoppingBag, label: 'Marketplace', screen: '/screens/Marketplace' },
    { icon: MapPin, label: 'Nearby Farmer Shops', screen: '/screens/NearbyShops' },
    { icon: Bug, label: 'Pest & Disease Helper', screen: '/screens/Helper' },
    { icon: Video, label: 'Learning Videos', screen: '/screens/LearningVideo' },
    { icon: User, label: 'My Account', screen: '/screens/Account' },
    { icon: Users, label: 'Community', screen: '/screens/Community' },
    { icon: Calendar, label: 'Irrigation Schedule', screen: '/screens/IrrigationSchedule' },
    { icon: Building2, label: 'Government Schemes', screen: '/screens/Schemes' },
  ];

  const otherItems = [
    { icon: Shield, label: 'Privacy', screen: '/screens/Privacy' },
    { icon: Info, label: 'About App', screen: '/screens/AboutApp' },
    { icon: LogOut, label: 'Logout', screen: '/screens/Logout' }, 
  ];

  const renderMenuItem = (item: any, index: number) => {
    const isActive = item.screen?.toLowerCase().includes(currentRoute?.toLowerCase());

    return (
      <TouchableOpacity
        key={index}
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          padding: 12,
          marginVertical: 4,
          borderRadius: 8,
          backgroundColor: isActive ? '#22c55e' : 'transparent',
        }}
        onPress={() => {
          if (item.screen) router.push(item.screen); // ✅ navigate to screen
          if (onClose) onClose();
        }}
      >
        <item.icon
          size={24}
          color={isActive ? '#ffffff' : '#1f2937'}
          style={{ marginRight: 12 }}
        />
        <Text
          style={{
            fontSize: 16,
            color: isActive ? '#ffffff' : '#1f2937',
            fontWeight: isActive ? '600' : '400',
            flex: 1,
          }}
        >
          {item.label}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <View
      style={{
        height: '100%',
        backgroundColor: '#ffffff',
        shadowColor: '#000',
        shadowOffset: { width: 2, height: 0 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
      }}
    >
      <View
        style={{
          height: 120,
          backgroundColor: '#22c55e',
          justifyContent: 'flex-end',
          padding: 20,
          paddingBottom: 16,
        }}
      >
        <Text style={{ color: '#ffffff', fontSize: 24, fontWeight: 'bold' }}>
          AgroShield
        </Text>
      </View>

      <ScrollView style={{ flex: 1 }}>
        <View style={{ padding: 12 }}>
          {menuItems.map(renderMenuItem)}
        </View>

        <View
          style={{
            height: 1,
            backgroundColor: '#e5e7eb',
            marginVertical: 8,
            marginHorizontal: 16,
          }}
        />

        <View style={{ paddingBottom: 20 }}>
          <Text
            style={{
              fontSize: 14,
              color: '#6b7280',
              fontWeight: '600',
              padding: 16,
              paddingBottom: 8,
            }}
          >
            Others
          </Text>
          {otherItems.map(renderMenuItem)}
        </View>
      </ScrollView>
    </View>
  );
}
