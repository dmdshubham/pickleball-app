import {
  Alignment,
  Color,
  CountInt,
  Flex,
  Height,
  IconSize,
  Opacity,
  Position,
  Timeout,
  Width,
} from '@constants/common';
import { isAndroid } from '@constants/platform';
import React from 'react';
import {
  Dimensions,
  StyleSheet,
  TouchableOpacity,
  TouchableOpacityProps,
  View,
} from 'react-native';
import Animated, {
  useAnimatedProps,
  useAnimatedStyle,
  useDerivedValue,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';

export const windowWidth = Dimensions.get('window').width;
const BOTTOM_BAR_HEIGHT = Height.height70;
const BOTTOM_BAR_ITEM_WIDTH = windowWidth / CountInt.count5;
const CURVE_WIDTH_HALF = Width.width60;
const CURVE_HEIGHT = Width.width35;

const AnimatedPath = Animated.createAnimatedComponent(Path);

type TabBarSkiaItemProps = {
  index: number;
  currentIndex: number;
  onPress: () => void;
  icon?: (props: {
    focused: boolean;
    color: string;
    size: number;
  }) => React.ReactNode;
  onLongPress: TouchableOpacityProps['onLongPress'];
  label: React.ReactNode;
};

const TabBarSvgItem = ({
  index,
  currentIndex,
  onPress,
  icon,
}: TabBarSkiaItemProps) => {
  // progress = animate towards this tab’s index when focused
  const progress = useDerivedValue(() => {
    const timingConfig = {
      duration: Timeout.timeout150,
      easing: Easing.inOut(Easing.bounce),
    };
    return withTiming(currentIndex, timingConfig);
  }, [currentIndex]);

  // Animated background path
  const animatedProps = useAnimatedProps(() => {
    const centerX =
      progress.value * BOTTOM_BAR_ITEM_WIDTH +
      BOTTOM_BAR_ITEM_WIDTH / CountInt.count2;
    const curveStart = centerX - CURVE_WIDTH_HALF;
    const curveEnd = centerX + CURVE_WIDTH_HALF;

    const d = `
      M0 0
      H${curveStart}
      C${curveStart + CountInt.count25} 0,
        ${centerX - CountInt.count25} ${CURVE_HEIGHT},
        ${centerX} ${CURVE_HEIGHT}
      C${centerX + CountInt.count25} ${CURVE_HEIGHT},
        ${curveEnd - CountInt.count25} 0,
        ${curveEnd} 0
      H${windowWidth}
      V${BOTTOM_BAR_HEIGHT}
      H0
      Z
    `;
    return { d };
  });

  // Animate icon lift
  const animatedIconStyle = useAnimatedStyle(() => {
    const isFocused = index === currentIndex;
    return {
      transform: [
        {
          translateY: withTiming(
            isFocused
              ? isAndroid
                ? -CURVE_HEIGHT - CountInt.count3
                : -CURVE_HEIGHT + CountInt.count2
              : CountInt.count0,
          ),
        },
      ],
    };
  });

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      activeOpacity={Opacity.opacity9}>
      <View style={[styles.container]}>
        {/* Background curve */}
        {index === CountInt.count0 && (
          <Svg
            width={windowWidth}
            height={BOTTOM_BAR_HEIGHT}
            viewBox={`0 0 ${windowWidth} ${BOTTOM_BAR_HEIGHT}`}
            preserveAspectRatio="none"
            stroke={isAndroid ? Color.textLight : ''}
            strokeWidth={CountInt.count1}
            style={StyleSheet.absoluteFill}>
            <AnimatedPath animatedProps={animatedProps} fill={Color.white} />
          </Svg>
        )}
        {/* Icon */}
        <Animated.View style={[styles.item, animatedIconStyle]}>
          {icon &&
            icon({
              focused: index === currentIndex,
              color: Color.transparent,
              size: IconSize.xlarge1,
            })}
        </Animated.View>
      </View>
    </TouchableOpacity>
  );
};

export default TabBarSvgItem;

const styles = StyleSheet.create({
  container: {
    flex: Flex.flex1,
    justifyContent: isAndroid ? Alignment.center : Alignment.flex_start,
  },
  item: {
    position: Position.absolute,
    alignSelf: Alignment.center,
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
  },
});
