import Navbar from '@/app/screens/Navbar';
import SidebarScreen from '@/app/screens/Sidebar';
import "@/global.css";
import { Stack, useSegments } from 'expo-router';
import React, { createRef, useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import DrawerLayout from 'react-native-gesture-handler/DrawerLayout';

export const drawerRef = createRef<DrawerLayout>();

export default function RootLayout() {
  const segments = useSegments();
  const currentRoute = segments[segments.length - 1];
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    if (segments.length > 0) {
      setIsReady(true);
    }
  }, [segments]);

  const authRoutes = ['index', 'Login', 'SignUp', 'OtpVerification', 'Registration'];
  
  const isAuthRoute = authRoutes.includes(currentRoute || '');
  
  const showNavbar = currentRoute === 'Dashboard' || currentRoute === 'Bot' || currentRoute === 'Recommendation'
                     || currentRoute === 'Marketplace' || currentRoute === 'Helper' || currentRoute === 'Logout' 
                     || currentRoute === 'Schemes' || currentRoute === 'Community' || currentRoute === 'Privacy'
                     || currentRoute === 'AboutApp' || currentRoute === 'LearningVideo' || currentRoute === 'IrrigationSchedule' 
                     || currentRoute === 'Account' || currentRoute === 'NearbyShops' ;

  if (!isReady) {
    return (
      <GestureHandlerRootView style={{ flex: 1 }}>
        <View style={styles.container}>
          <Stack screenOptions={{ headerShown: false }} />
        </View>
      </GestureHandlerRootView>
    );
  }

  if (isAuthRoute) {
    return (
      <GestureHandlerRootView style={{ flex: 1 }}>
        <View style={styles.container}>
          <Stack screenOptions={{ headerShown: false }} />
        </View>
      </GestureHandlerRootView>
    );
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <DrawerLayout
        ref={drawerRef}
        drawerWidth={300}
        drawerPosition="left"
        drawerType="front"
        edgeWidth={50}
        renderNavigationView={() => (
          <SidebarScreen onClose={() => drawerRef.current?.closeDrawer()} />
        )}
        drawerLockMode={isAuthRoute ? 'locked-closed' : 'unlocked'}
      >
        <View style={styles.container}>
          <Stack screenOptions={{ headerShown: false }} />
          {showNavbar && <Navbar />}
        </View>
      </DrawerLayout>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
});