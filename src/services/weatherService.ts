import axios from 'axios';

const API_KEY = 'ad75a76e8fa3c5c85d9e2f93d9fc3480';
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

export interface WeatherData {
    city: string;
    temp: number;
    condition: string;
    description: string;
    humidity: number;
    windSpeed: number;
    conditionCode: string;
}

export const getWeatherByCity = async (city: string): Promise<WeatherData> => {
    try {
        const response = await axios.get(`${BASE_URL}?q=${city}&appid=${API_KEY}&units=metric`);
        const data = response.data;

        const weatherData = {
            city: data.name,
            temp: data.main.temp,
            condition: data.weather[0].main,
            description: data.weather[0].description,
            humidity: data.main.humidity,
            windSpeed: data.wind.speed,
            conditionCode: data.weather[0].main,
        };

        console.log('Weather Data:', weatherData);
        return weatherData;
    } catch (error) {
        if (axios.isAxiosError(error) && error.response) {
            throw new Error(error.response.data.message || 'Error fetching weather data');
        }
        throw new Error('Network error or invalid city name');
    }
};
