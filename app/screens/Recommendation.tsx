import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, Dimensions, Image, Modal, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Use your actual backend URL
const BASE_URL = 'http://localhost:5000';

interface SensorData {
  icon: string;
  label: string;
  value: string;
  plot: string;
  unit: string;
  status: string;
}

interface CropData {
  id: string;
  name: string;
  image: string;
  droughtResistance: string;
  waterRequirement: string;
  potentialYield: string;
  estimatedPrice: string;
  suitabilityScore: number;
}

interface PlotData {
  id: string;
  name: string;
  size: string;
  location: string;
}

export default function RecommendationScreen() {
  const { width } = Dimensions.get('window');
  const [sensorData, setSensorData] = useState<SensorData[]>([]);
  const [recommendedCrops, setRecommendedCrops] = useState<CropData[]>([]);
  const [availablePlots, setAvailablePlots] = useState<PlotData[]>([]);
  const [selectedPlot, setSelectedPlot] = useState('plot_1');
  const [selectedPlotName, setSelectedPlotName] = useState('Plot 1');
  const [loading, setLoading] = useState(true);
  const [analyzing, setAnalyzing] = useState(false);
  const [plotModalVisible, setPlotModalVisible] = useState(false);

  // Fetch initial sensor data and plots
  useEffect(() => {
    fetchSensorData();
    fetchAvailablePlots();
  }, []);

  const fetchSensorData = async (plotId = selectedPlot) => {
    try {
      const response = await fetch(`${BASE_URL}/api/sensor-data?plotId=${plotId}`);
      const data = await response.json();
      setSensorData(data.sensorReadings);
      setSelectedPlotName(data.plotName);
    } catch (error) {
      console.error('Error fetching sensor data:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchAvailablePlots = async () => {
    try {
      const response = await fetch(`${BASE_URL}/api/plots`);
      const data = await response.json();
      setAvailablePlots(data.plots);
    } catch (error) {
      console.error('Error fetching plots:', error);
    }
  };

  const handlePlotSelection = async (plot: PlotData) => {
    try {
      // Update selected plot
      setSelectedPlot(plot.id);
      setSelectedPlotName(plot.name);
      
      // Fetch sensor data for the selected plot
      await fetchSensorData(plot.id);
      
      // Clear previous recommendations
      setRecommendedCrops([]);
      
      setPlotModalVisible(false);
    } catch (error) {
      console.error('Error switching plot:', error);
      Alert.alert('Error', 'Failed to switch plot');
    }
  };

  const handleAnalyzeFarmData = async () => {
    setAnalyzing(true);
    try {
      const response = await fetch(`${BASE_URL}/api/analyze-farm`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          plotId: selectedPlot,
          season: "Kharif",
          preferences: { droughtResistance: "high" }
        }),
      });
      const data = await response.json();
      setRecommendedCrops(data.recommendedCrops);
    } catch (error) {
      console.error('Error analyzing farm data:', error);
    } finally {
      setAnalyzing(false);
    }
  };

  const handleViewCropDetails = async (cropId: string) => {
    try {
      const response = await fetch(`${BASE_URL}/api/crop-details/${cropId}`);
      const cropDetails = await response.json();
      Alert.alert(
        cropDetails.name,
        `${cropDetails.description}\n\nScientific Name: ${cropDetails.detailedInfo.scientificName}\nOptimal Temperature: ${cropDetails.detailedInfo.optimalTemperature}\nGrowth Period: ${cropDetails.detailedInfo.harvestingTime}`
      );
    } catch (error) {
      console.error('Error fetching crop details:', error);
    }
  };

  if (loading) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: '#fff', justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#22C55E" />
        <Text style={{ marginTop: 10 }}>Loading sensor data...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
      {/* Header */}
      <View style={{ flexDirection: 'row', alignItems: 'center', padding: 16, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#E5E5E5', justifyContent: 'center' }}>
        <Text style={{ fontSize: 18, fontWeight: '600' }}>Crop Recommendation</Text>
      </View>

      <ScrollView style={{ flex: 1 }}>
        {/* Current Plot Info */}
        <View style={{ marginVertical: 12, paddingHorizontal: 16 }}>
          <Text style={{ fontSize: 14, fontWeight: '500', marginBottom: 8, color: '#666' }}>
            Current Plot: {selectedPlotName}
          </Text>
        </View>

        {/* Step 1: Sensor Readings */}
        <View style={{ marginVertical: 12, paddingHorizontal: 16 }}>
          <Text style={{ fontSize: 16, fontWeight: '600', marginBottom: 12, color: '#333' }}>
            Step 1: Confirm Sensor Readings
          </Text>
          {sensorData.map((item, index) => (
            <View key={index} style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', padding: 16, borderRadius: 12, marginBottom: 8, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 3, elevation: 3 }}>
              <Text style={{ fontSize: 24, marginRight: 12 }}>{item.icon}</Text>
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 16, color: '#333' }}>{item.label}</Text>
                <Text style={{ fontSize: 14, color: '#666', marginTop: 4 }}>{item.plot}</Text>
              </View>
              <Text style={{ fontSize: 16, fontWeight: '600', color: '#333' }}>{item.value}</Text>
            </View>
          ))}
        </View>

        {/* Plot Selection */}
        <TouchableOpacity 
          style={{ marginTop: 12, backgroundColor: '#F1F1F1', padding: 10, borderRadius: 8, alignItems: 'center', width: 170, marginRight: 10, alignSelf: 'flex-end' }}
          onPress={() => setPlotModalVisible(true)}
        >
          <Text style={{ fontSize: 14, fontWeight: '500', color: '#333', textAlign: 'center' }}>Select Different Plot</Text>
        </TouchableOpacity>

        {/* Step 2: Analyze Button */}
        <View style={{ marginVertical: 12, paddingHorizontal: 16 }}>
          <Text style={{ fontSize: 16, fontWeight: '600', marginBottom: 12, color: '#333' }}>Step 2: Analyze Farm Data</Text>
          <TouchableOpacity 
            style={{ backgroundColor: '#22c55e', padding: 16, borderRadius: 12, alignItems: 'center' }}
            onPress={handleAnalyzeFarmData}
            disabled={analyzing}
          >
            {analyzing ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={{ color: '#fffff', fontSize: 16, fontWeight: '600' }}>Analyze Farm Data</Text>
            )}
          </TouchableOpacity>
        </View>

        {/* Step 3: Recommended Crops */}
        <View style={{ marginVertical: 12, paddingHorizontal: 16, paddingBottom: 35 }}>
          <Text style={{ fontSize: 16, fontWeight: '600', marginBottom: 12, color: '#333' }}>Step 3: Recommended Crops</Text>
          {recommendedCrops.map((crop, index) => (
            <View key={crop.id} style={{ backgroundColor: '#fff', borderRadius: 12, marginBottom: 16, overflow: 'hidden', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 3, elevation: 3 }}>
              {/* Use uri for remote images */}
              <Image 
                source={{ uri: crop.image }} 
                style={{ width: '100%', height: 200, resizeMode: 'cover' }} 
                onError={(e) => console.log('Image loading error for:', crop.name, e.nativeEvent.error)}
              />
              <View style={{ padding: 16 }}>
                {index === 0 && (
                  <Text style={{ color: '#22c55e', fontWeight: 'bold', fontSize: 14, marginBottom: 4 }}>Recommended</Text>
                )}
                <Text style={{ fontSize: 18, fontWeight: '600', marginBottom: 8, color: '#333' }}>{crop.name}</Text>
                <Text style={{ fontSize: 14, color: '#666', marginBottom: 4 }}>Drought Resistance: {crop.droughtResistance}</Text>
                <Text style={{ fontSize: 14, color: '#666', marginBottom: 4 }}>Water Requirement: {crop.waterRequirement}</Text>
                <Text style={{ fontSize: 14, color: '#666', marginBottom: 4 }}>Potential Yield: {crop.potentialYield}</Text>
                <Text style={{ fontSize: 14, color: '#666', marginBottom: 4 }}>Estimated Market Price: {crop.estimatedPrice}</Text>
                <Text style={{ fontSize: 14, color: '#666', marginBottom: 4 }}>Suitability Score: {crop.suitabilityScore}%</Text>

                <TouchableOpacity
                  style={{ marginTop: 12, padding: 8, borderRadius: 8, backgroundColor: '#F3F4F6', alignItems: 'center' }}
                  onPress={() => handleViewCropDetails(crop.id)}
                >
                  <Text style={{ color: '#333', fontSize: 14, fontWeight: '500' }}>View Details</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>

      {/* Plot Selection Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={plotModalVisible}
        onRequestClose={() => setPlotModalVisible(false)}
      >
        <View style={{ flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <View style={{ backgroundColor: 'white', borderTopLeftRadius: 20, borderTopRightRadius: 20, padding: 20, maxHeight: '60%' }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <Text style={{ fontSize: 18, fontWeight: '600' }}>Select Plot</Text>
              <TouchableOpacity onPress={() => setPlotModalVisible(false)}>
                <Text style={{ fontSize: 20, color: '#666' }}>✕</Text>
              </TouchableOpacity>
            </View>

            <ScrollView>
              {availablePlots.map((plot) => (
                <TouchableOpacity
                  key={plot.id}
                  style={{
                    backgroundColor: selectedPlot === plot.id ? '#e8f5e8' : '#f8f9fa',
                    padding: 16,
                    borderRadius: 12,
                    marginBottom: 12,
                    borderWidth: 2,
                    borderColor: selectedPlot === plot.id ? '#22c55e' : 'transparent'
                  }}
                  onPress={() => handlePlotSelection(plot)}
                >
                  <Text style={{ fontSize: 16, fontWeight: '600', marginBottom: 4 }}>{plot.name}</Text>
                  <Text style={{ fontSize: 14, color: '#666', marginBottom: 2 }}>Size: {plot.size}</Text>
                  <Text style={{ fontSize: 14, color: '#666' }}>Location: {plot.location}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}