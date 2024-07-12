import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import { BorderRadius, Color, Dimension, Durations, Percentages } from '../../constants/common';

export enum ProgressModes {
  Stepper = 'stepper',
  ProgressBar = 'ProgressBar'
}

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
  mode = ProgressModes.Stepper, 
  progress = MIN, 
  color = Color.arcticLime 
}: CustomProgressBar) => {
  const progressValue = mode === ProgressModes.Stepper ? (step / (totalSteps || 1)) * MAX : progress;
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

const styles = StyleSheet.create({
  container: {
    height: Dimension.xxxSmall1,
    backgroundColor: Color.gray,
    borderRadius: BorderRadius.extraLarge,
    overflow: 'hidden',
  },
  progressBar: {
    height: Percentages.hundred,
    borderRadius: BorderRadius.extraLarge,
    borderTopLeftRadius: BorderRadius.extraLarge,
    borderBottomLeftRadius: BorderRadius.extraLarge,
  },
});

export default CustomProgressBar;
