import { View, Text, StyleSheet, ScrollView, FlatList, ActivityIndicator, Image } from 'react-native'
import React, { useEffect, useState } from 'react'
import { weatherData } from '../services/api';

interface perHourProps {
    weatherData: weatherData
}

export default function TemperaturePerHour({weatherData}: perHourProps) {
    
    const todasLasHoras = weatherData.forecast.forecastday.flatMap(dia => dia.hour);
    const horasFuturas = todasLasHoras.filter(horaItem => {
        return (horaItem.time_epoch + 3600) >= weatherData.location.localtime_epoch
    })

    return (
        <View >
            <FlatList
                style={styles.container}
                horizontal
                showsHorizontalScrollIndicator={false}
                data={horasFuturas}

                keyExtractor={(item) => item.time_epoch.toString()}

                renderItem={({ item, index }) => {
                    const isNow = index === 0;
                    const textHour = isNow ? 'Now' : item.time.split(' ')[1];
                    return (
                        <View style={styles.card}>

                            <Text style={styles.text}>{textHour}</Text>
                            <Image
                                source={{ uri: `https:${item.condition.icon}` }}
                                style={{ width: 50, height: 50, marginBottom: 10 }}
                            />
                            <Text style={styles.text}>{Math.round(item.temp_c)}°C</Text>
                        </View>
                    )
                }}
            />
            
        
        </View >

    )
}

const styles = StyleSheet.create({
    container: {
        height: 160,
        backgroundColor: 'rgba(48, 119, 188, 0.8)',
        marginHorizontal: 20,
        marginTop: 20,
        borderRadius: 30,
        paddingVertical: 10,
        flexGrow: 0,
    },
    card: {
        marginHorizontal: 10,
        alignItems: 'center',
        justifyContent: 'center',
        width: 70,
    },
    text: {
        color: 'white',
        marginBottom: 10,
        fontSize: 15,
        fontWeight: 'bold',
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

})