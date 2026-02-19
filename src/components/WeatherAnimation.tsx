import React from 'react';
import { StyleSheet, View } from 'react-native';
import LottieView from 'lottie-react-native';

interface WeatherAnimationProps {
    condition: string;
}

const WeatherAnimation: React.FC<WeatherAnimationProps> = ({ condition }) => {
    const getAnimation = () => {
        switch (condition.toLowerCase()) {
            case 'clear':
                return require('../assets/animations/clear-day.json');
            case 'clouds':
                return require('../assets/animations/cloudy.json');
            case 'rain':
                return require('../assets/animations/rain.json');
            case 'thunderstorm':
                return require('../assets/animations/thunderstorms.json');
            case 'snow':
                return require('../assets/animations/snow.json');
            case 'mist':
            case 'smoke':
            case 'haze':
            case 'dust':
            case 'fog':
            case 'sand':
            case 'ash':
            case 'squall':
            case 'tornado':
                return require('../assets/animations/mist.json');
            default:
                return require('../assets/animations/mist.json');
        }
    };

    return (
        <View style={styles.container}>
            <LottieView
                source={getAnimation()}
                style={styles.animation}
                autoPlay
                loop
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: 250,
        height: 250,
        justifyContent: 'center',
        alignItems: 'center',
    },
    animation: {
        width: '100%',
        height: '100%',
    },
});

export default WeatherAnimation;
