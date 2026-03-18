import { View, Text, StyleSheet, ActivityIndicator, FlatList, Image } from 'react-native'
import React, { useState, useEffect } from 'react'
import { weatherData } from '../services/api';

interface dayForecastProps {
    weatherData: weatherData
}



export default function DaysForecast({ weatherData }: dayForecastProps) {


    const forecastDays = weatherData.forecast.forecastday;

    return (
        <FlatList
            style={styles.container}
            scrollEnabled={false}
            data={forecastDays}
            keyExtractor={(item) => item.date}
            renderItem={({ item, index }) => {
                const lastItem = index === forecastDays.length - 1;
                return (
                    <View>
                        <View style={[styles.container_day]}>
                            <Text style={styles.textBase}>{item.date.split('-')[2]}</Text>
                            <Image
                                source={{ uri: `https:${item.day.condition.icon}` }}
                                style={styles.condition_icon}
                            />
                            <Text style={styles.textBase}>L: {Math.round(item.day.mintemp_c)}°</Text>
                            <Text style={styles.textBase}>H: {Math.round(item.day.maxtemp_c)}°</Text>

                            <Text style={styles.textBase}>Humidity: {item.day.avghumidity} %</Text>
                        </View>
                        {!lastItem && <View style={styles.separator} />}
                    </View>
                )
            }}
        />
    )
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: 'rgba(48, 119, 188, 0.8)',
        marginHorizontal: 20,
        marginTop: 20,
        marginBottom: 50,
        borderRadius: 20,
    },
    container_day: {
        display: 'flex',
        flexDirection: 'row',
        width: '100%',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 8,
        paddingHorizontal: 20,

    },
    separator: {
        height: 1,
        backgroundColor: 'rgba(98, 151, 204)',
        marginHorizontal: 15,
    },
    textBase: {
        marginVertical: 12,
        color: 'white',
        fontSize: 15,
        fontWeight: 'bold',
    },
    condition_icon: {
        width: 40,
        height: 40,
        marginTop: 4,

    },
})