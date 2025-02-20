import React, { useEffect, useRef, useState } from 'react';
import { View, Animated, ViewStyle, LayoutChangeEvent } from 'react-native';
import { styles } from './styles';
import { ProgressModes } from '../../enums/ENUM';
import { Color } from '@constants/common';
import { useTheme } from '@styles/theme/ThemeProvider';

interface CustomProgressBar {
  step: number;
  totalSteps?: number;
  mode?: string;
  progress?: number;
  color?: string;
  style?: ViewStyle;
}

const MAX = 100;
const MIN = 0;

const CustomProgressBar = ({
  step,
  totalSteps = 1,
  mode = ProgressModes.STEPPER,
  progress = MIN,
  color = Color.arcticLime, // Use a simple default color for now
  style,
}: CustomProgressBar) => {
  const [containerWidth, setContainerWidth] = useState(MAX); // Default width
  const animatedWidth = useRef(new Animated.Value(MIN)).current;
  const { theme } = useTheme();
  const themeColor = theme.colors.linkColor;
  const progressValue =
    mode === ProgressModes.STEPPER
      ? Math.max(Math.min((step / totalSteps) * MAX, MAX), MIN)
      : Math.max(Math.min(progress, MAX), MIN);

  useEffect(() => {
    Animated.timing(animatedWidth, {
      toValue: progressValue,
      duration: 500, // Simplified duration for debugging
      useNativeDriver: false, // No native driver for now
    }).start();
  }, [progressValue]);

  const handleLayout = (event: LayoutChangeEvent) => {
    const { width } = event.nativeEvent.layout;
    setContainerWidth(width);
  };

  return (
    <View style={[styles.container, style]} onLayout={handleLayout}>
      <Animated.View
        style={[
          styles.progressBar,
          {
            width: animatedWidth.interpolate({
              inputRange: [MIN, MAX],
              outputRange: [0, containerWidth],
            }),
            backgroundColor: themeColor,
            borderTopRightRadius: progressValue >= MAX ? 4 : 8,
            borderBottomRightRadius: progressValue >= MAX ? 4 : 8,
          },
        ]}
      />
    </View>
  );
};

export default CustomProgressBar;
