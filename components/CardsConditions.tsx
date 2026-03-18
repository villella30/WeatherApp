import { View, Text, ActivityIndicator, StyleSheet } from 'react-native'
import React, { useEffect, useState } from 'react'
import { weatherData } from '../services/api';


import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import IoniconsWater from '@expo/vector-icons/Ionicons';
import IoniconsSunny from '@expo/vector-icons/Ionicons';


interface cardsConditionProps {
    weatherData: weatherData;
}

export default function CardsConditions({ weatherData }: cardsConditionProps) {

    const getFeelsLike = (temp: number, feelsLike: number, wind: number) => {
        const diff = feelsLike - temp;
        if (diff >= 2) return 'The humidity makes it feel hotter'
        if (diff <= 2) return 'The wind makes it feel colder.'
        return 'Similar to the actual temperature'
    };

    const getUvIndex = (uv: number) => {
        if (uv >= 0 && uv <= 2) return 'Low'
        if (uv > 2 && uv <= 5) return 'Moderate'
        if (uv > 5 && uv <= 7) return 'High'
        if (uv > 7 && uv <= 10) return 'Very High'
        if (uv > 10) return 'Extreme'
    }
    const current = weatherData.current;

    return (

        <View style={styles.container}>

            <View style={styles.row}>

                <View style={styles.card}>
                    <Text style={styles.titleText}><FontAwesome5 name="wind" size={15}/>  WIND</Text>
                    <Text style={styles.text}>{Math.round(weatherData.current.wind_kph)} kp/h</Text>
                    <Text style={styles.subText}>Direction: {weatherData.current.wind_dir}</Text>
                </View>

                <View style={styles.card}>
                    <Text style={styles.titleText}><FontAwesome name="thermometer-3" size={15}/>  FEELS LIKE</Text>
                    <Text style={styles.text}>{Math.round(weatherData.current.feelslike_c)}°</Text>
                    <Text style={styles.subText} >{getFeelsLike(
                        current.temp_c,
                        current.feelslike_c,
                        current.wind_kph
                    )}</Text>
                </View>
            </View>

            <View style={styles.row}>

                <View style={styles.card}>
                    <Text style={styles.titleText}><IoniconsWater name="water-sharp" size={15}/>  PRECIPITATION</Text>
                    <Text style={styles.text}>{Math.round(weatherData.current.precip_mm)} mm</Text>
                    <Text style={styles.subText}> Today</Text>
            </View>

                <View style={styles.card}>
                    <Text style={styles.titleText}><IoniconsSunny name="sunny" size={15}/>  UV INDEX</Text>
                    <Text style={styles.text}>{Math.round(weatherData.current.uv)}</Text>
                    <Text style={styles.subText} >{getUvIndex(
                        current.uv
                    )}</Text>
                </View>
            </View>

        </View>


    )
}

const styles = StyleSheet.create({
    container: {
        marginHorizontal: 20,
        marginTop: 15,
        gap: 15,
    },
    row: {
        flexDirection: 'row',
        gap: 15,
    },
    card: {
        flex: 1,
        aspectRatio: 1,
        backgroundColor: 'rgba(48, 119, 188, 0.8)',
        borderRadius: 20,
        padding: 20,
    },
    titleText: {
        fontSize: 15,
        fontWeight: 'bold',
        fontFamily: 'avenir',
        color: 'rgba(200, 230, 500)',


    },
    text: {
        color: 'white',
        fontSize: 35,
        paddingTop: 15,
        fontWeight: 'bold',
        fontFamily: 'helvetica',
    },
    subText: {
        paddingTop: 40,
        fontSize: 13,
        color: 'white',

    },
})