import React, { useEffect, useRef } from 'react';
import { View, Animated } from 'react-native';
import { BorderRadius, Color, Durations, Percentages } from '../../constants/common';
import { styles } from './styles';
import { ProgressModes } from '../../enums/ENUM';

interface CustomProgressBar {
  step: number;
  totalSteps?: number;
  mode?: string;
  progress?: number;
  color?: string;
}

const MAX = 100;
const MIN = 0;

const CustomProgressBar = ({ 
  step, 
  totalSteps, 
  mode = ProgressModes.STEPPER, 
  progress = MIN, 
  color = Color.arcticLime 
}: CustomProgressBar) => {
  const progressValue = mode === ProgressModes.STEPPER ? (step / (totalSteps || 1)) * MAX : progress;
  const animatedWidth = useRef(new Animated.Value(MIN)).current;

  useEffect(() => {
    Animated.timing(animatedWidth, {
      toValue: progressValue,
      duration: Durations.Low,
      useNativeDriver: false,
    }).start();
  }, [progressValue]);

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.progressBar,
          {
            width: animatedWidth.interpolate({
              inputRange: [MIN, progressValue],
              outputRange: [Percentages.zero, `${progressValue}%`],
            }),
            backgroundColor: color,
            borderTopRightRadius: progressValue >= MAX ? BorderRadius.extraSmall : BorderRadius.extraLarge,
            borderBottomRightRadius: progressValue >= MAX ? BorderRadius.extraSmall : BorderRadius.extraLarge,
          },
        ]}
      />
    </View>
  );
};

export default CustomProgressBar;
