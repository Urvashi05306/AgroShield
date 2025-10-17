import * as ImagePicker from 'expo-image-picker'; // You'll need to install expo-image-picker
import { Camera, Upload } from 'lucide-react-native';
import React, { useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    Image,
    Platform,
    ScrollView,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';


const BASE_URL = 'http://localhost:5000';

interface PestAnalysisResult {
  id: string;
  diseaseName: string;
  confidence: number;
  description: string;
  treatment: string[];
  preventiveMeasures: string[];
  severity: 'Low' | 'Medium' | 'High';
}

export default function Helper() {
  const [loading, setLoading] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState<PestAnalysisResult | null>(null);

  // Request camera permissions
  const requestCameraPermission = async () => {
    if (Platform.OS !== 'web') {
      const { status } = await ImagePicker.requestCameraPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission required', 'Sorry, we need camera permissions to make this work!');
        return false;
      }
    }
    return true;
  };

  // Request gallery permissions
  const requestGalleryPermission = async () => {
    if (Platform.OS !== 'web') {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission required', 'Sorry, we need gallery permissions to make this work!');
        return false;
      }
    }
    return true;
  };

  // Take photo with camera
  const handleTakePhoto = async () => {
    try {
      const hasPermission = await requestCameraPermission();
      if (!hasPermission) return;

      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
      });

      if (!result.canceled && result.assets && result.assets[0].uri) {
        setSelectedImage(result.assets[0].uri);
        await analyzeImage(result.assets[0].uri);
      }
    } catch (error) {
      console.error('Error taking photo:', error);
      Alert.alert('Error', 'Failed to take photo');
    }
  };

  // Upload photo from gallery
  const handleUploadPhoto = async () => {
    try {
      const hasPermission = await requestGalleryPermission();
      if (!hasPermission) return;

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
      });

      if (!result.canceled && result.assets && result.assets[0].uri) {
        setSelectedImage(result.assets[0].uri);
        await analyzeImage(result.assets[0].uri);
      }
    } catch (error) {
      console.error('Error uploading photo:', error);
      Alert.alert('Error', 'Failed to upload photo');
    }
  };

  // Analyze image with backend API
  const analyzeImage = async (imageUri: string) => {
    try {
      setLoading(true);
      setAnalysisResult(null);

      // Create form data for file upload
      const formData = new FormData();
      formData.append('image', {
        uri: imageUri,
        type: 'image/jpeg',
        name: 'pest_analysis.jpg',
      } as any);

      const response = await fetch(`${BASE_URL}/api/pest/analyze`, {
        method: 'POST',
        body: formData,
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      const data = await response.json();

      if (data.success) {
        setAnalysisResult(data.analysis);
        Alert.alert(
          'Analysis Complete', 
          `Identified: ${data.analysis.diseaseName}\nConfidence: ${(data.analysis.confidence * 100).toFixed(1)}%`
        );
      } else {
        Alert.alert('Analysis Failed', data.error || 'Could not analyze the image');
      }
    } catch (error) {
      console.error('Error analyzing image:', error);
      Alert.alert('Error', 'Failed to analyze image. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Get treatment recommendations
  const getTreatmentRecommendations = async (diseaseId: string) => {
    try {
      const response = await fetch(`${BASE_URL}/api/pest/treatment/${diseaseId}`);
      const data = await response.json();
      
      if (data.success) {
        return data.treatment;
      }
      return null;
    } catch (error) {
      console.error('Error fetching treatment:', error);
      return null;
    }
  };

  // Get similar cases
  const getSimilarCases = async (diseaseName: string) => {
    try {
      const response = await fetch(`${BASE_URL}/api/pest/similar-cases`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ diseaseName }),
      });
      
      const data = await response.json();
      return data.similarCases || [];
    } catch (error) {
      console.error('Error fetching similar cases:', error);
      return [];
    }
  };

  // Reset analysis
  const resetAnalysis = () => {
    setSelectedImage(null);
    setAnalysisResult(null);
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* Header */}
      <View className="px-4 py-3 flex-row justify-center items-center border-b border-gray-100">
        <Text 
          className="text-gray-800 text-center"
          style={{ fontSize: 18, fontWeight: '600' }}
        >
          Pest & Disease Helper
        </Text>
      </View>

      {/* Main Content */}
      <ScrollView style={{ flex: 1, paddingHorizontal: 16, paddingBottom: 55 }}>
      <View className="flex-1 px-4 pt-6">
        <Text className="text-gray-600 text-base mb-8 leading-relaxed">
          Capture or upload a photo of the affected leaf to identify potential issues and receive treatment recommendations.
        </Text>

        {/* Selected Image Preview */}
        {selectedImage && (
          <View className="mb-6">
            <Text className="text-gray-700 font-medium mb-2">Selected Image:</Text>
            <Image 
              source={{ uri: selectedImage }} 
              className="w-full h-48 rounded-lg"
              resizeMode="cover"
            />
            <TouchableOpacity 
              onPress={resetAnalysis}
              className="mt-2 self-start"
            >
              <Text className="text-red-500 text-sm">Choose different image</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Analysis Result */}
        {analysisResult && (
          <View className="mb-6 p-4 bg-green-50 rounded-lg border border-green-200">
            <Text className="text-lg font-semibold text-green-800 mb-2">
              {analysisResult.diseaseName}
            </Text>
            <Text className="text-green-700 mb-2">
              Confidence: {(analysisResult.confidence * 100).toFixed(1)}%
            </Text>
            <Text className="text-green-700 mb-2">
              Severity: {analysisResult.severity}
            </Text>
            <Text className="text-green-700">
              {analysisResult.description}
            </Text>
          </View>
        )}

        {/* Loading Indicator */}
        {loading && (
          <View className="mb-6 items-center">
            <ActivityIndicator size="large" color="#10B981" />
            <Text className="text-gray-600 mt-2">Analyzing image...</Text>
          </View>
        )}

        {/* Action Buttons */}
        <View style={{ paddingBottom: 15 }}>
          {/* Take Photo Button */}
          <TouchableOpacity
            className="bg-green-500 rounded-xl flex-row items-center justify-center py-3 px-4 mb-4"
            onPress={handleTakePhoto}
            disabled={loading}
            accessibilityLabel="Take a photo"
          >
            <Camera size={24} color="black" />
            <Text className="text-black font-medium ml-2 text-base">
              {loading ? 'Processing...' : 'Take Photo'}
            </Text>
          </TouchableOpacity>

          {/* Upload Photo Button */}
          <TouchableOpacity
            className="bg-[#f1f5f9] rounded-xl flex-row items-center justify-center py-3 px-4"
            onPress={handleUploadPhoto}
            disabled={loading}
            accessibilityLabel="Upload a photo"
          >
            <Upload size={24} color="black" />
            <Text className="text-black font-medium ml-2 text-base">
              {loading ? 'Processing...' : 'Upload Photo'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
      </ScrollView>
    </SafeAreaView>
  );
}