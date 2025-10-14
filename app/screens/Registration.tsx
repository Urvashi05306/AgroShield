import { useNavigation } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Alert,
  Dimensions,
  ScrollView,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

// Replace with your backend IP or localhost if testing
const API_BASE = "http://localhost:5000";

const Registration: React.FC = () => {
  const navigation = useNavigation<any>();
  const router = useRouter();

  const [formData, setFormData] = useState({
    fullName: '',
    emailId: '',
    mobileNumber: '',
    state: '',
    post: '',
    villageName: '',
    mostRainfallMonth: '',
    averageTemperature: '',
    cropsCultivated: '',
    languagesKnown: '',
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = async () => {
    try {
      const response = await fetch(`${API_BASE}/api/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        Alert.alert("Success", data.message, [
          {
            text: "OK",
            onPress: () => {
              // Navigate to Dashboard
              router.replace("/screens/Dashboard");
              // Optional: reset form after submission
              setFormData({
                fullName: '',
                emailId: '',
                mobileNumber: '',
                state: '',
                post: '',
                villageName: '',
                mostRainfallMonth: '',
                averageTemperature: '',
                cropsCultivated: '',
                languagesKnown: '',
              });
            },
          },
        ]);
      } else {
        Alert.alert("Error", data.message || "Something went wrong!");
      }
    } catch (error) {
      console.error("API Error:", error);
      Alert.alert("Error", "Failed to connect to server");
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#ffffff', paddingTop: 5 }}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />

      {/* Header */}
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          paddingHorizontal: 16,
          paddingVertical: 12,
          backgroundColor: '#ffffff',
          borderBottomWidth: 1,
          borderBottomColor: '#f0f0f0',
        }}
      >
        <Text style={{ fontWeight: 'bold', fontSize: 16, color: '#000000', alignSelf: 'center' }}>
          Registration
        </Text>
      </View>

      <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
        <View style={{ paddingHorizontal: 16, paddingVertical: 20, paddingBottom: 40 }}>

          {/* Input Fields */}
          {[
            { label: 'Full Name', key: 'fullName', placeholder: 'Enter your full name', keyboardType: 'default' },
            { label: 'Email ID', key: 'emailId', placeholder: 'Enter your email address', keyboardType: 'email-address' },
            { label: 'Mobile Number', key: 'mobileNumber', placeholder: 'Enter your mobile number', keyboardType: 'phone-pad' },
            { label: 'State', key: 'state', placeholder: 'Select your state', keyboardType: 'default' },
            { label: 'Post', key: 'post', placeholder: 'Select your Post', keyboardType: 'default' },
            { label: 'Village Name', key: 'villageName', placeholder: 'Enter your village name', keyboardType: 'default' },
            { label: 'Most Rainfall Month', key: 'mostRainfallMonth', placeholder: 'Select month', keyboardType: 'default' },
            { label: 'Average Temperature (°C)', key: 'averageTemperature', placeholder: 'Enter average temperature', keyboardType: 'numeric' },
          ].map(field => (
            <View key={field.key} style={{ marginBottom: 20 }}>
              <Text style={{ fontSize: 14, fontWeight: '500', color: '#333333', marginBottom: 8 }}>
                {field.label}
              </Text>
              <TextInput
                style={{
                  backgroundColor: '#f5f5f5',
                  borderRadius: 8,
                  paddingHorizontal: 16,
                  paddingVertical: 14,
                  fontSize: 16,
                  color: '#333333',
                  borderWidth: 1,
                  borderColor: '#e0e0e0',
                  minHeight: 50,
                }}
                placeholder={field.placeholder}
                placeholderTextColor="#999"
                keyboardType={field.keyboardType as any}
                value={(formData as any)[field.key]}
                onChangeText={value => handleInputChange(field.key, value)}
              />
            </View>
          ))}

          {/* Multiline Inputs */}
          {[
            { label: 'Crops Cultivated', key: 'cropsCultivated', placeholder: 'Enter crops cultivated' },
            { label: 'Languages Known', key: 'languagesKnown', placeholder: 'Enter languages known' },
          ].map(field => (
            <View key={field.key} style={{ marginBottom: 20 }}>
              <Text style={{ fontSize: 14, fontWeight: '500', color: '#333333', marginBottom: 8 }}>
                {field.label}
              </Text>
              <TextInput
                style={{
                  backgroundColor: '#f5f5f5',
                  borderRadius: 8,
                  paddingHorizontal: 16,
                  paddingVertical: 14,
                  fontSize: 16,
                  color: '#333333',
                  borderWidth: 1,
                  borderColor: '#e0e0e0',
                  minHeight: 100,
                  textAlignVertical: 'top',
                }}
                placeholder={field.placeholder}
                placeholderTextColor="#999"
                multiline
                numberOfLines={4}
                value={(formData as any)[field.key]}
                onChangeText={value => handleInputChange(field.key, value)}
              />
            </View>
          ))}

          {/* Submit Button */}
          <TouchableOpacity
            style={{
              backgroundColor: '#22c55e',
              borderRadius: 8,
              paddingVertical: 16,
              alignItems: 'center',
              justifyContent: 'center',
              marginTop: 20,
              elevation: 3,
            }}
            onPress={handleSubmit}
          >
            <Text style={{ color: '#fffff', fontWeight: 'bold', fontSize: 16 }}>
              Submit
            </Text>
          </TouchableOpacity>

        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Registration;
