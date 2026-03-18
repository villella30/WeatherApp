export interface weatherData {
    location: {
        name: string;
        localtime_epoch: number;
    }
    current: {
        is_day: number;
        temp_c: number;
        condition: {
            text: string;
            code: number;
        }
        wind_kph: number;
        uv: number;
        wind_dir: string;
        feelslike_c: number;
    }
    forecast: {
        forecastday: Array<{
            date: string;
            day: {
                maxtemp_c: number;
                mintemp_c: number;
                avghumidity: number;
                condition: {
                    text: string;
                    icon: string;
                }
            }
            hour: Array<{
                time: string;
                temp_c: number;
                time_epoch: number;
                condition: {
                    text: string;
                    icon: string;
                }
            }>;
        }>
    }
}
export interface search {
    name: string;
    country: string;
    lat: number;
    lon: number;
}


export const getCitySearch = async (city: string): Promise<search[]> => {
    try {
        const response = await fetch(`http://api.weatherapi.com/v1/search.json?key=31d0214a5c424a28990163909262201&q=${city}`)
        if(!response.ok) {
            throw new Error(`Errro HTTP: ${response.status}`);
        }
        const data: search[] = await response.json();
        return data;
    } catch (error) {
        throw new Error('Error al encontrar ciudad');
    }
}

export const getWeatherData = async (query: string, dias: number): Promise<weatherData> => {
    try {
        const response = await fetch(`http://api.weatherapi.com/v1/forecast.json?key=31d0214a5c424a28990163909262201&q=${query}&days=${dias}&aqi=no&alerts=no`);
        if (!response.ok) {
            throw new Error(`Error HTTP: ${response.status}`);
        }
        const data: weatherData = await response.json();
        return data;

    } catch (error) {
        throw new Error('Error al obtener datos del clima');
    }
}

