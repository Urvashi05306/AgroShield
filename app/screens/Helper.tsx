import { Camera, Upload } from 'lucide-react-native';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const Helper: React.FC = () => {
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
      <View className="flex-1 px-4 pt-6">
        <Text className="text-gray-600 text-base mb-8 leading-relaxed">
          Capture or upload a photo of the affected leaf to identify potential issues and receive treatment recommendations.
        </Text>

        {/* Action Buttons */}
        <View style={{ paddingBottom: 15 }}>
          {/* Take Photo Button */}
          <TouchableOpacity
            className="bg-green-500 rounded-xl flex-row items-center justify-center py-3 px-4"
            accessibilityLabel="Take a photo"
          >
            <Camera size={24} color="black" />
            <Text className="text-black font-medium ml-2 text-base">
              Take Photo
            </Text>
          </TouchableOpacity>
          </View>

          {/* Upload Photo Button */}
          <TouchableOpacity
            className="bg-[#f1f5f9] rounded-xl flex-row items-center justify-center py-3 px-4"
            accessibilityLabel="Upload a photo"
          >
            <Upload size={24} color="black" />
            <Text className="text-black-600 font-medium ml-2 text-base">
              Upload Photo
            </Text>
          </TouchableOpacity>
        </View>
     
    </SafeAreaView>
  );
};

export default Helper;