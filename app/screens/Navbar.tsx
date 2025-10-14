import { useRouter, useSegments } from 'expo-router';
import { Home, Leaf, ShoppingBag, User } from 'lucide-react-native';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

type Tab = {
  name: string;
  label: string;
  icon: React.ElementType;
  route: string;
};

export default function Navbar() {
  const router = useRouter();
  const segments = useSegments();
  const currentRoute = segments[segments.length - 1];

  const tabs: Tab[] = [
    { name: 'Dashboard', icon: Home, label: 'Dashboard', route: '/screens/Dashboard' },
    { name: 'Recommendation', icon: Leaf, label: 'Recommendation', route: '/screens/Recommendation' },
    { name: 'Marketplace', icon: ShoppingBag, label: 'Marketplace', route: '/screens/Marketplace' },
    { name: 'Account', icon: User, label: 'Account', route: '/screens/Account' },
  ];

  const goTo = (path: string) => router.push(path as any);

  return (
    <View
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: '#fff',
        borderTopWidth: 1,
        borderTopColor: '#E0E0E0',
        height: 80, // Fixed minimal height
        paddingBottom: 25,
      }}
    >
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-around',
          alignItems: 'center',
          flex: 1,
        }}
      >
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = currentRoute.toLowerCase() === tab.name.toLowerCase();

          return (
            <TouchableOpacity
              key={tab.name}
              onPress={() => goTo(tab.route)}
              style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}
              activeOpacity={0.7}
            >
              <Icon size={24} color={isActive ? '#4CAF50' : '#666'} />
              <Text style={{ fontSize: 10, marginTop: 2, color: isActive ? '#4CAF50' : '#666' }}>
                {tab.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}