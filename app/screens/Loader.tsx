import { useRouter } from 'expo-router';
import React, { useEffect, useRef } from 'react';
import { Animated, Dimensions, Image, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

const Loader: React.FC = () => {
  const router = useRouter();
  const progress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.timing(progress, {
        toValue: 1,
        duration: 3000,
        useNativeDriver: false,
      })
    ).start();

    const timer = setTimeout(() => {
      router.replace("/screens/Login"); // correct route
    }, 3000);

    return () => clearTimeout(timer);
  }, [progress, router]);

  const widthInterpolate = progress.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#FFFFFF", justifyContent: "flex-start", alignItems: "center", paddingHorizontal: 20, paddingTop: 60 }}>
      <View style={{ width: width * 0.85, aspectRatio: 0.8, backgroundColor: "#F5E9D5", justifyContent: "center", alignItems: "center", marginBottom: 30, borderRadius: 12 }}>
        <Image
          source={require("../../assets/images/logo.png")}
          style={{ width: 150, height: 150, resizeMode: "contain", marginBottom: 20 }}
        />
        <Text style={{ fontSize: 14, color: "#2C6E49", letterSpacing: 6, marginTop: 10 }}>
          SINTUAL
        </Text>
      </View>

      <Text style={{ fontSize: 24, fontWeight: "bold", color: "#000", marginTop: 10, textAlign: "center" }}>
        AgroShield
      </Text>

      <View style={{ position: "absolute", bottom: 40, left: 20, right: 20 }}>
        <Text style={{ fontSize: 14, color: "#000", marginBottom: 6, textAlign: "left" }}>Loading...</Text>
        <View style={{ height: 8, width: "100%", backgroundColor: "#E6E6E6", overflow: "hidden", borderRadius: 5 }}>
          <Animated.View
            style={{ width: widthInterpolate, height: "100%", backgroundColor: "#2C6E49", borderRadius: 5 }}
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

export default Loader;
