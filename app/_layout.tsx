// app/_layout.tsx
import Navbar from '@/app/screens/Navbar';
import SidebarScreen from '@/app/screens/Sidebar';
import "@/global.css";
import { Stack, useSegments } from 'expo-router';
import React, { createRef, useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import DrawerLayout from 'react-native-gesture-handler/DrawerLayout';

// ✅ Export drawerRef so screens can open/close the drawer
export const drawerRef = createRef<DrawerLayout>();

export default function RootLayout() {
  const segments = useSegments();
  const currentRoute = segments[segments.length - 1];
  const [isReady, setIsReady] = useState(false);

  // Wait for segments to be populated
  useEffect(() => {
    if (segments.length > 0) {
      setIsReady(true);
    }
  }, [segments]);

  // Define routes where drawer should be disabled (auth screens)
  const authRoutes = ['index', 'Login', 'SignUp', 'OtpVerification', 'Registration'];
  
  // Check if current route is an auth route
  const isAuthRoute = authRoutes.includes(currentRoute || '');
  
  // Show Navbar only for certain screens
  const showNavbar = currentRoute === 'Dashboard' || currentRoute === 'Bot' || currentRoute === 'Recommendation'
                     || currentRoute === 'Marketplace' || currentRoute === 'Helper' || currentRoute === 'Logout' 
                     || currentRoute === 'Schemes' || currentRoute === 'Community' || currentRoute === 'Privacy'
                     || currentRoute === 'AboutApp' || currentRoute === 'LearningVideo' || currentRoute === 'IrrigationSchedule' 
                     || currentRoute === 'Account' || currentRoute === 'NearbyShops' ;

  // Don't render anything until we know the current route
  if (!isReady) {
    return (
      <GestureHandlerRootView style={{ flex: 1 }}>
        <View style={styles.container}>
          <Stack screenOptions={{ headerShown: false }} />
        </View>
      </GestureHandlerRootView>
    );
  }

  // If it's an auth route, render without drawer
  if (isAuthRoute) {
    return (
      <GestureHandlerRootView style={{ flex: 1 }}>
        <View style={styles.container}>
          <Stack screenOptions={{ headerShown: false }} />
          {/* No Navbar on auth screens */}
        </View>
      </GestureHandlerRootView>
    );
  }

  // For non-auth routes, render with drawer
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