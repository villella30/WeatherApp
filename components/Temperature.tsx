
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native'
import React, { useState, useEffect } from 'react';
import { weatherData } from '../services/api';

interface TemperatureProps {
    weatherData: weatherData;
}

export default function Temperature({weatherData}: TemperatureProps) {



    return (
        <View style={styles.container}>
                <Text style={styles.location}>{weatherData.location.name}</Text>
                <Text style={styles.temperature}>{Math.round(weatherData.current.temp_c)}°C</Text>
            <Text style={styles.condition}>{weatherData.current.condition.text}</Text>
            <Text style={styles.highLow}>
                H:{Math.round(weatherData.forecast.forecastday[0].day.maxtemp_c)}°
                L:{Math.round(weatherData.forecast.forecastday[0].day.mintemp_c)}°
            </Text>
        </View>
    )
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'flex-start',
        alignItems: 'center',
        paddingTop: 20,
        marginHorizontal: 20,
        borderRadius: 30,
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    loadingText: {
        marginTop: 10,
        fontSize: 16,
        fontFamily: 'avenir',
        color: '#504f4f'
    },
    location: {
        fontSize: 35,
        fontWeight: '300',
        fontFamily: 'avenir',
        color: '#ffffff',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 1,
        shadowRadius: 15,
    },
    temperature: {
        fontSize: 80,
        fontWeight: '100',
        fontFamily: 'avenir',
        color: '#ffffff',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 1,
        shadowRadius: 15,
    },
    condition: {
        fontSize: 25,
        fontWeight: '500',
        fontFamily: 'avenir',
        color: '#ffffff',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 1,
        shadowRadius: 15,
    },
    highLow: {
        fontSize: 28,
        fontWeight: '500',
        fontFamily: 'avenir',
        color: '#ffffff',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 1,
        shadowRadius: 15,
    },
})


