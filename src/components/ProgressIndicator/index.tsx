import React from 'react';
import { View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  interpolate,
  Extrapolation,
  interpolateColor,
} from 'react-native-reanimated';
import { styles } from './styles';
import { Color, Height, Width } from '@constants/common';

interface ProgressIndicatorProps {
  itemCount: number;
  scrollX: Animated.SharedValue<number>;
  snapInterval: number;
}

const ProgressIndicator: React.FC<ProgressIndicatorProps> = ({
  itemCount,
  scrollX,
  snapInterval,
}) => {
  return (
    <View style={styles.container}>
      {Array.from({ length: itemCount }).map((_, index) => {
        const animatedStyle = useAnimatedStyle(() => {
          const inputRange = [
            (index - 1) * snapInterval,
            index * snapInterval,
            (index + 1) * snapInterval,
          ];

          const width = interpolate(
            scrollX.value,
            inputRange,
            [Width.width0, Width.width20, Width.width0],
            Extrapolation.CLAMP
          );

          const backgroundColor = interpolateColor(
            scrollX.value,
            inputRange,
            [Color.aquaMarine1, Color.white, Color.aquaMarine1]
          );

          return {
            width,
            backgroundColor,
            height: Height.height2,
          };
        });

        return (
          <View key={index} style={styles.line}>
            <Animated.View style={animatedStyle} />
          </View>
        );
      })}
    </View>
  );
};

export default ProgressIndicator;
