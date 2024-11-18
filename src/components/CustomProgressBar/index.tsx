import React, { useEffect, useRef } from 'react';
import { View, Animated, ViewStyle } from 'react-native';
import { styles } from './styles';
import { ProgressModes } from '../../enums/ENUM';
import { Color } from '@constants/common';

interface CustomProgressBar {
  step: number;
  totalSteps?: number;
  mode?: string;
  progress?: number;
  color?: string;
  style?: ViewStyle;
}

const MAX = 200;
const MIN = 0;

const CustomProgressBar = ({
  step,
  totalSteps = 1,
  mode = ProgressModes.STEPPER,
  progress = MIN,
  color = Color.arcticLime, // Use a simple default color for now
  style,
}: CustomProgressBar) => {
  // Calculate progress value
  const progressValue =
    mode === ProgressModes.STEPPER
      ? Math.max(Math.min((step / totalSteps) * MAX, MAX), MIN)
      : Math.max(Math.min(progress, MAX), MIN);

  // Create an animated value
  const animatedWidth = useRef(new Animated.Value(MIN)).current;

  useEffect(() => {
    // Run animation on progress value update
    Animated.timing(animatedWidth, {
      toValue: progressValue,
      duration: 500, // Simplified duration for debugging
      useNativeDriver: false, // No native driver for now
    }).start();
  }, [progressValue]);

  return (
    <View style={[styles.container, style]}>
      <Animated.View
        style={[
          styles.progressBar,
          {
            width: animatedWidth.interpolate({
              inputRange: [MIN, MAX],
              outputRange: [0, MAX], // Simplified output range
            }),
            backgroundColor: color,
            borderTopRightRadius: progressValue >= MAX ? 4 : 8,
            borderBottomRightRadius: progressValue >= MAX ? 4 : 8,
          },
        ]}
      />
    </View>
  );
};

export default CustomProgressBar;
