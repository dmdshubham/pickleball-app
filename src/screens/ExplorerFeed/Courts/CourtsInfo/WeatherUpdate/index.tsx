import React, { useEffect, useState } from 'react';
import { View, TouchableOpacity } from 'react-native';
import Text from '@components/Text';
import { createStyles } from './style';
import { useTheme } from '@styles/theme/ThemeProvider';
import {
  Color,
  FontSizes,
  FontWeight,
  KM_TO_MILES,
  Spacing,
} from '@constants/common';
import { getFormattedDate } from '@screens/AddNewCourt/utils';
import SunIcon from '@assets/images/court/sun';
import * as RNLocalize from 'react-native-localize';
interface WeatherData {
  temperature_apparent?: number;
  condition?: string;
  precipitation?: number;
  humidity?: number;
  wind_speed?: number;
}

interface CourtDetails {
  weather?: WeatherData & { precipitation_total?: number };
}

// Convert temperature between Celsius and Fahrenheit
const convertTemperature = (temp: number) => {
  return Math.round((temp * 9) / 5 + 32);
};

const convertWindSpeed = (speed: number) => {
  return Math.round(speed * KM_TO_MILES);
};

const WeatherUpdate = ({ courtDetails }: { courtDetails: CourtDetails }) => {
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const [isFahrenheit, setIsFahrenheit] = useState<boolean>(false);

  useEffect(() => {
    const setDefaultTemperatureUnit = () => {
      const country = RNLocalize.getCountry(); // Always returns device region code
      setIsFahrenheit(country.toUpperCase() === 'US');
    };

    setDefaultTemperatureUnit();
  }, []);

  const temperature = courtDetails?.weather?.temperature_apparent || 0;
  const displayTemp = isFahrenheit
    ? convertTemperature(temperature)
    : temperature;

  const renderTemperatureToggle = () => (
    <TouchableOpacity
      style={styles.temperatureToggle}
      onPress={() => setIsFahrenheit(!isFahrenheit)}>
      <View style={[styles.toggleButton, isFahrenheit && styles.activeToggle]}>
        <Text
          content="°F"
          fontSize={FontSizes.fontSmall4}
          fontWeight={FontWeight.medium}
          color={isFahrenheit ? Color.white : theme.colors.scheduleTitle}
        />
      </View>
      <View style={[styles.toggleButton, !isFahrenheit && styles.activeToggle]}>
        <Text
          content="°C"
          fontSize={FontSizes.fontSmall4}
          fontWeight={FontWeight.medium}
          color={!isFahrenheit ? Color.white : theme.colors.scheduleTitle}
        />
      </View>
    </TouchableOpacity>
  );

  const renderWeatherDetails = () => {
    const windSpeed = courtDetails?.weather?.wind_speed || 0;
    const displayWindSpeed = isFahrenheit
      ? convertWindSpeed(windSpeed)
      : Math.round(windSpeed);
    const windUnit = isFahrenheit ? 'mph' : 'km/h';

    return (
      <View style={styles.weatherDetails}>
        <Text
          content={`Precipitation:${Math.round(courtDetails?.weather?.precipitation_total || 0)}%`}
          fontSize={FontSizes.fontSmall1}
          fontWeight={FontWeight.normal}
          color={Color.greyDim}
          style={styles.detailText}
        />
        <Text
          content={`Humidity: ${courtDetails?.weather?.humidity}% `}
          fontSize={FontSizes.fontSmall1}
          fontWeight={FontWeight.normal}
          color={Color.greyDim}
          style={styles.detailText}
        />
        <Text
          content={`Wind: ${displayWindSpeed} ${windUnit}`}
          fontSize={FontSizes.fontSmall1}
          fontWeight={FontWeight.normal}
          color={Color.greyDim}
          style={styles.detailText}
        />
      </View>
    );
  };

  return (
    <View style={styles.wheatherContainer}>
      <View style={styles.leftSection}>
        <View style={styles.iconDegree}>
          <SunIcon color={theme.colors.primary} />
          <Text
            style={styles.degreeTitle}
            content={`${Math.round(displayTemp)}`}
          />
        </View>
        {renderTemperatureToggle()}
      </View>

      <View style={styles.rightSection}>
        <View style={styles.weatherInfo}>
          <Text
            content={courtDetails?.weather?.condition ?? ''}
            fontSize={FontSizes.fontMedium1}
            fontWeight={FontWeight.medium}
            lineHeight={Spacing.large3}
          />
          <Text
            content={getFormattedDate()}
            fontSize={FontSizes.fontSmall2}
            fontWeight={FontWeight.normal}
            lineHeight={Spacing.large2}
            color={Color.greyDim}
          />
        </View>
        <View style={styles.bottomBorder}></View>
        {renderWeatherDetails()}
      </View>
    </View>
  );
};

export default WeatherUpdate;
