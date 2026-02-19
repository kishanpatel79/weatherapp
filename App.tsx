import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Keyboard,
  StatusBar,
  ScrollView,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { Search, Wind, Droplets, MapPin } from 'lucide-react-native';
import { getWeatherByCity, WeatherData } from './src/services/weatherService';
import WeatherAnimation from './src/components/WeatherAnimation';

const App = () => {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchWeather = async (cityName: string) => {
    if (!cityName.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const data = await getWeatherByCity(cityName);
      console.log('Received weather data in App:', data);
      setWeather(data);
      setCity('');
      Keyboard.dismiss();
    } catch (err: any) {
      setError(err.message);
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };



  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" backgroundColor="#0f172a" />
      <SafeAreaView style={styles.container}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={true}
          keyboardShouldPersistTaps="handled"
        >
          {/* Header / Search Section */}
          <View style={styles.header}>
            <Text style={styles.appTitle}>MainWeather</Text>
            <View style={styles.searchContainer}>
              <TextInput
                style={styles.searchInput}
                placeholder="Enter city name..."
                placeholderTextColor="#94a3b8"
                value={city}
                onChangeText={setCity}
                onSubmitEditing={() => fetchWeather(city)}
              />
              <TouchableOpacity
                style={styles.searchButton}
                onPress={() => fetchWeather(city)}
                activeOpacity={0.7}>
                <Search color="#fff" size={20} />
              </TouchableOpacity>
            </View>
          </View>

          {/* Error Message */}
          {error && (
            <View style={styles.errorContainer}>
              <Text style={styles.errorText}>{error}</Text>
            </View>
          )}

          {/* Loading Indicator */}
          {loading && (
            <View style={styles.loaderContainer}>
              <ActivityIndicator size="large" color="#38bdf8" />
              <Text style={styles.loadingText}>Fetching Weather...</Text>
            </View>
          )}

          {/* Weather Content */}
          {!loading && weather && (
            <View style={styles.weatherCard}>
              <View style={styles.locationContainer}>
                <MapPin color="#38bdf8" size={24} />
                <Text style={styles.cityName}>{weather.city}</Text>
              </View>

              {/* Animation Section */}
              <View style={styles.animationContainer}>
                <WeatherAnimation condition={weather.condition} />
              </View>

              {/* Info Section */}
              <View style={styles.mainInfo}>
                <Text style={styles.temperature}>
                  {Math.round(weather.temp)}°C
                </Text>
                <Text style={styles.conditionText}>{weather.condition}</Text>
                <Text style={styles.description}>{weather.description}</Text>
              </View>

              {/* Details Section */}
              <View style={styles.detailsRow}>
                <View style={styles.detailItem}>
                  <View style={styles.detailIconContainer}>
                    <Droplets color="#38bdf8" size={20} />
                  </View>
                  <Text style={styles.detailLabel}>Humidity</Text>
                  <Text style={styles.detailValue}>{weather.humidity}%</Text>
                </View>

                <View style={styles.detailItem}>
                  <View style={styles.detailIconContainer}>
                    <Wind color="#38bdf8" size={20} />
                  </View>
                  <Text style={styles.detailLabel}>Wind Speed</Text>
                  <Text style={styles.detailValue}>{weather.windSpeed} m/s</Text>
                </View>
              </View>
            </View>
          )}

          {/* Empty State */}
          {!loading && !weather && !error && (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>Search for a city to see the weather!</Text>
            </View>
          )}
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
    alignItems: 'center',
  },
  header: {
    width: '100%',
    marginBottom: 30,
    marginTop: 10,
  },
  appTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#f8fafc',
    textAlign: 'center',
    marginBottom: 20,
    letterSpacing: 1,
  },
  searchContainer: {
    flexDirection: 'row',
    backgroundColor: '#1e293b',
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 5,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 8,
  },
  searchInput: {
    flex: 1,
    height: 50,
    color: '#f8fafc',
    fontSize: 16,
    paddingRight: 10,
  },
  searchButton: {
    backgroundColor: '#38bdf8',
    width: 40,
    height: 40,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 100,
  },
  loadingText: {
    color: '#94a3b8',
    marginTop: 10,
    fontSize: 16,
  },
  errorContainer: {
    width: '100%',
    padding: 15,
    backgroundColor: '#ef444420',
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#ef444460',
    marginBottom: 20,
  },
  errorText: {
    color: '#f87171',
    textAlign: 'center',
    fontWeight: '600',
  },
  weatherCard: {
    width: '100%',
    alignItems: 'center',
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  cityName: {
    fontSize: 32,
    fontWeight: '700',
    color: '#f8fafc',
    marginLeft: 10,
  },
  animationContainer: {
    marginVertical: 10,
  },
  mainInfo: {
    alignItems: 'center',
    marginBottom: 30,
  },
  temperature: {
    fontSize: 80,
    fontWeight: '900',
    color: '#fff',
    textShadowColor: '#38bdf850',
    textShadowOffset: { width: 0, height: 4 },
    textShadowRadius: 10,
  },
  conditionText: {
    fontSize: 24,
    fontWeight: '600',
    color: '#38bdf8',
    textTransform: 'uppercase',
    letterSpacing: 2,
    marginBottom: 5,
  },
  description: {
    fontSize: 16,
    color: '#94a3b8',
    textTransform: 'capitalize',
  },
  detailsRow: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  detailItem: {
    width: '48%',
    backgroundColor: '#1e293b',
    borderRadius: 25,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
  detailIconContainer: {
    backgroundColor: '#38bdf820',
    padding: 10,
    borderRadius: 15,
    marginBottom: 10,
  },
  detailLabel: {
    color: '#94a3b8',
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 5,
    textTransform: 'uppercase',
  },
  detailValue: {
    color: '#f8fafc',
    fontSize: 18,
    fontWeight: '700',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    marginTop: 100,
  },
  emptyText: {
    color: '#64748b',
    fontSize: 16,
    fontStyle: 'italic',
  },
});

export default App;
