import { StatusBar } from 'expo-status-bar';
import { ImageBackground, ScrollView, StyleSheet, View, Text, TextInput, TouchableOpacity, FlatList } from 'react-native';
import { useState, useEffect } from 'react';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';
import { search, weatherData } from './services/api';

import Temperature from './components/Temperature';
import TemperaturePerHour from './components/TemperaturePerHour';
import DaysForecast from './components/DaysForecast';
import CardsConditions from './components/CardsConditions';

import { getWeatherData, getCitySearch } from './services/api'



export default function App() {

  const [query, setQuery] = useState("")
  const [searchResults, setSearchResults] = useState<search[]>([])
  const [weather, setWeather] = useState<weatherData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const handleSearch = async (text: string) => {
    setQuery(text);
    if (text.length > 2) {
      try {
        const results = await getCitySearch(text);
        setSearchResults(results);
      } catch (error) {
        console.log(error);
      }
    } else {
      setSearchResults([]);
    }
  }
  const handleSelectCity = async (citySelect: search) => {
    try {
      setSearchResults([]);
      setQuery('');

      const exactQuery = `${citySelect.lat},${citySelect.lon}`;
      const data = await getWeatherData(exactQuery, 3)
      setWeather(data);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    const cargarDatos = async () => {
      try {
        const data = await getWeatherData('Buenos Aires', 3);
        setWeather(data)
      } catch (error) {
        setError('Error al obtener los datos del clima');
      } finally {
        setLoading(false);
      }
    }
    cargarDatos();
  }, []);

  if (loading) {
    return (
      <View>
        <Text>Cargando datos</Text>
      </View>
    )
  }

  if (!weather) {
    return (
      <View>
        <Text>{error || 'No se pudieron cargar los datos del clima.'}</Text>
      </View>
    )
  }

  const getBackgrondImage = (code: number, isDay: number) => {
    // Día
    if (code === 1003 && isDay === 1) return require('./assets/partly-cloudy.jpg'); // Nublado Parcial Dia

    if ([1006, 1009].includes(code) && isDay === 1) return require('./assets/cielo-nublado.png'); // Nublado Dia

    if ([1063, 1180, 1183].includes(code) && isDay === 1) return require('./assets/rainy-day.jpg'); // Lluvia Dia

    if (code === 1000 && isDay === 1) return require('./assets/cielo-soleado.jpg'); // Soleado Dia

    if (code === 1000 && isDay === 0) return require('./assets/cielo-noche.jpg'); // Despejado Noche

    return require('./assets/cielo-soleado.jpg');
  }

  const current = weather.current;
  return (
    <SafeAreaProvider>
    <ImageBackground
      source={getBackgrondImage(
        current.condition.code,
        current.is_day
      )}
      style={styles.backgroundImage}
      resizeMode="cover"
    >
      {/* CORRECCIÓN 2: SafeAreaView */}
      <SafeAreaView style={styles.container}>

        {/* === SECCIÓN DEL BUSCADOR === */}
        <View style={styles.searchSection}>
          <TextInput
            style={styles.searchInput}
            placeholder='Buscar Ciudad...'
            placeholderTextColor="rgba(255,255,255,0.6)"
            value={query}
            onChangeText={handleSearch}
          />

          {/* LA LISTA FLOTANTE */}
          {searchResults.length > 0 && (
            <View style={styles.resultsContainer}>
              <FlatList
                data={searchResults}
                keyExtractor={(item) => `${item.lat}-${item.lon}`}
                // Añadimos keyboardShouldPersistTaps para que el botón funcione al primer toque
                keyboardShouldPersistTaps="handled"
                renderItem={({ item }) => (
                  <TouchableOpacity
                    style={styles.resultItem}
                    onPress={() => handleSelectCity(item)}
                  >
                    <Text style={styles.resultText}>{item.name}, {item.country}</Text>
                  </TouchableOpacity>
                )}
              />
            </View>
          )}
        </View>

        {/* === SECCIÓN DEL CLIMA === */}
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled" // Permite scrollear aunque el teclado esté abierto
        >
          <Temperature weatherData={weather} />
          <View style={styles.separator}></View>
          <TemperaturePerHour weatherData={weather} />
          <View style={styles.lowSepartor}></View>
          <CardsConditions weatherData={weather} />
          <View style={styles.lowSepartor}></View>
          <DaysForecast weatherData={weather} />
        </ScrollView>

      </SafeAreaView>
      <StatusBar style="light" />
    </ImageBackground>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  backgroundImage: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  container: {
    flex: 1,
  },
  centerView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  scrollContent: {
    paddingBottom: 50, // Mejor usar padding en el scroll que un margin grande al final
  },
  separator: {
    paddingTop: '15%',
  },
  lowSepartor: {
    paddingTop: '10%',
  },

  // === ESTILOS DEL BUSCADOR ===
  searchSection: {
    paddingHorizontal: 20,
    marginTop: 15,
    zIndex: 100, // Vital para que flote sobre el ScrollView
  },
  searchInput: {
    backgroundColor: 'rgba(0, 0, 0, 0.4)', // Fondo semitransparente elegante
    color: 'white',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderRadius: 15,
    fontSize: 16,
  },
  resultsContainer: {
    position: 'absolute',
    top: 60,
    left: 20,
    right: 20,
    backgroundColor: 'white',
    borderRadius: 15,
    maxHeight: 250, // Si hay muchos resultados, se scrollea internamente
    zIndex: 100,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  resultItem: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  resultText: {
    fontSize: 16,
    color: '#333',
  }
});