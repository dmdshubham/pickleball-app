import React, { useState } from 'react';
import { View, TouchableOpacity } from 'react-native';
import Text from '@components/Text';
import { createStyles } from './style';
import { useTheme } from '@styles/theme/ThemeProvider';
import { Color, FontSizes, FontWeight, Spacing } from '@constants/common';
import { getFormattedDate } from '@screens/AddNewCourt/utils';
import SunIcon from '@assets/images/court/sun';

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

const WeatherUpdate = ({ courtDetails }: { courtDetails: CourtDetails }) => {
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const [isFahrenheit, setIsFahrenheit] = useState(false);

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

  const renderWeatherDetails = () => (
    <View style={styles.weatherDetails}>
      <Text
        content={`Precipitation: ${(courtDetails?.weather?.precipitation_total || 0).toFixed(2)}% `}
        fontSize={FontSizes.fontSize10}
        fontWeight={FontWeight.normal}
        color={Color.greyDim}
        style={styles.detailText}
      />
      <Text
        content={`Humidity: ${courtDetails?.weather?.humidity}% `}
        fontSize={FontSizes.fontSize10}
        fontWeight={FontWeight.normal}
        color={Color.greyDim}
        style={styles.detailText}
      />
      <Text
        content={`Wind: ${courtDetails?.weather?.wind_speed}mph`}
        fontSize={FontSizes.fontSize10}
        fontWeight={FontWeight.normal}
        color={Color.greyDim}
        style={styles.detailText}
      />
    </View>
  );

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
            content={courtDetails?.weather?.condition || 'Patchy rain nearby'}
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
