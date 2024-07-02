import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import { BorderRadius, Color, Dimension, Durations, Percentages } from '../../constants/common';

interface StepperProps {
  step: number,
  totalSteps: number
}

const MAX = 100;

const Stepper = ({ step, totalSteps }: StepperProps) => {
  const progress = (step / totalSteps) * MAX;
  const animatedWidth = useRef(new Animated.Value(step)).current;

  useEffect(() => {
    Animated.timing(animatedWidth, {
      toValue: progress,
      duration: Durations.Low,
      useNativeDriver: false,
    }).start();
  }, [progress]);

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.progressBar,
          {
            width: animatedWidth.interpolate({
              inputRange: [step, MAX],
              outputRange: [Percentages.zero, Percentages.hundred],
            }),
            borderTopRightRadius: progress < MAX ? BorderRadius.extraLarge : BorderRadius.extraSmall,
            borderBottomRightRadius: progress < MAX ? BorderRadius.extraLarge : BorderRadius.extraSmall,
          },
        ]}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: Dimension.xxxSmall1,
    backgroundColor: Color.stepperBackground,
    borderRadius: BorderRadius.extraLarge,
    overflow: 'hidden',
  },
  progressBar: {
    height: Percentages.hundred,
    backgroundColor: Color.arcticLime,
    borderTopLeftRadius: BorderRadius.extraLarge,
    borderBottomLeftRadius: BorderRadius.extraLarge,
  },
});

export default Stepper;
