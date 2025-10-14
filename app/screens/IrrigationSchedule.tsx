import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Dimensions, ScrollView, Text, View } from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import { SafeAreaView } from 'react-native-safe-area-context';

const screenWidth = Dimensions.get('window').width;
const BASE_URL = 'http://localhost:5000';

interface IrrigationSchedule {
  id: string;
  name: string;
  time: string;
  duration: string;
  status: string;
}

interface MoistureLevel {
  id: string;
  name: string;
  currentLevel: number;
  trend: string;
  trendType: string;
  chartData: {
    labels: string[];
    datasets: {
      data: number[];
    }[];
  };
}

const chartConfig = {
  backgroundGradientFrom: '#ffffff',
  backgroundGradientTo: '#ffffff',
  color: (opacity = 1) => `rgba(34, 197, 94, ${opacity})`,
  strokeWidth: 2,
  decimalPlaces: 0,
  propsForLabels: {
    fontSize: 12,
    fill: '#6B7280',
  },
};

export default function IrrigationSchedule() {
  const [upcomingIrrigation, setUpcomingIrrigation] = useState<IrrigationSchedule[]>([]);
  const [moistureLevels, setMoistureLevels] = useState<MoistureLevel[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      const [scheduleResponse, moistureResponse] = await Promise.all([
        fetch(`${BASE_URL}/api/irrigation/schedule`),
        fetch(`${BASE_URL}/api/irrigation/moisture-levels`)
      ]);

      const scheduleData = await scheduleResponse.json();
      const moistureData = await moistureResponse.json();

      setUpcomingIrrigation(scheduleData.upcomingIrrigation || []);
      setMoistureLevels(moistureData.moistureLevels || []);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (loading) {
    return (
      <SafeAreaView className="flex-1 bg-white justify-center items-center">
        <ActivityIndicator size="large" color="#22c55e" />
        <Text className="mt-2 text-gray-600">Loading irrigation data...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="px-4 py-3 flex-row justify-center items-center border-b border-gray-100">
        <Text className="text-gray-800 text-center" style={{ fontSize: 18, fontWeight: '600' }}>
          Irrigation Schedule
        </Text>
      </View>

      <ScrollView className="flex-1 px-4">
        <View className="mt-6">
          <Text className="text-base font-semibold text-gray-900 mb-4">
            Upcoming Irrigation
          </Text>

          {upcomingIrrigation.map((field) => (
            <View key={field.id} className="flex-row items-center justify-between mb-4 bg-gray-50 p-4 rounded-lg">
              <View className="flex-row items-center">
                <View className="w-2 h-2 rounded-full bg-green-500 mr-3" />
                <View>
                  <Text className="text-base font-medium text-gray-900">{field.name}</Text>
                  <Text className="text-sm text-gray-500">{field.time}</Text>
                </View>
              </View>
              <Text className="text-base font-medium text-gray-900">{field.duration}</Text>
            </View>
          ))}
        </View>

        <View className="mt-6" style={{ paddingBottom: 50 }}>
          <Text className="text-base font-semibold text-gray-900 mb-4">
            Soil Moisture Levels
          </Text>

          {moistureLevels.map((field) => (
            <View key={field.id} className="mb-6">
              <View className="mb-2">
                <Text className="text-base font-medium text-gray-900">{field.name}</Text>
                <View className="flex-row items-center">
                  <Text className="text-2xl font-bold text-gray-900">{field.currentLevel}%</Text>
                  <Text className={`text-sm ml-2 ${
                    field.trendType === 'positive' ? 'text-green-500' : 'text-red-500'
                  }`}>
                    Last 7 Days {field.trend}
                  </Text>
                </View>
              </View>
              <LineChart
                data={field.chartData}
                width={screenWidth - 32}
                height={180}
                chartConfig={chartConfig}
                bezier
                withDots={false}
                withInnerLines={false}
                withOuterLines={false}
                withVerticalLines={false}
                withHorizontalLines={false}
                style={{ marginVertical: 8, borderRadius: 8 }}
              />
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}