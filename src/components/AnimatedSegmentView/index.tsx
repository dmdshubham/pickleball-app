import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  TouchableWithoutFeedback,
  Animated,
  LayoutChangeEvent,
} from 'react-native';
import { useTheme } from '@styles/theme/ThemeProvider';
import { createStyles } from './styles';
import { CountInt, Spacing } from '@constants/common';
import { useSchedule } from '@redux/hooks/useSchedule';

export interface AnimatedToggleOptionProps {
  id: string | number;
  title: string;
}

interface AnimatedToggleSwitchProps {
  options: AnimatedToggleOptionProps[];
  selectedId: string | number;
  onChange: (id: string | number) => void;
}

const AnimatedToggleSwitch: React.FC<AnimatedToggleSwitchProps> = ({
  options,
  selectedId,
  onChange,
}) => {
  const { theme } = useTheme();
  const styles = createStyles(theme);

  const { loading } = useSchedule();

  const [containerWidth, setContainerWidth] = useState(CountInt.count0);
  const [optionWidth, setOptionWidth] = useState(CountInt.count0);
  const anim = useRef(new Animated.Value(CountInt.count0)).current;

  useEffect(() => {
    const index = options.findIndex(o => o.id === selectedId);
    if (index !== CountInt.countMinus1) {
      Animated.spring(anim, {
        toValue: index,
        useNativeDriver: false,
        friction: CountInt.count8,
        tension: CountInt.count60,
      }).start();
    }
  }, [selectedId, options]);

  const handleLayout = (e: LayoutChangeEvent) => {
    const { width } = e.nativeEvent.layout;
    const horizontalPadding = Spacing.small2 * CountInt.count2;
    const adjustedWidth = width - horizontalPadding;

    setContainerWidth(adjustedWidth);
    setOptionWidth(adjustedWidth / options.length);
  };

  const translateX = anim.interpolate({
    inputRange: options.map((_, i) => i),
    outputRange: options.map((_, i) => i * optionWidth),
  });

  return (
    <View style={styles.outerContainer}>
      <View
        onLayout={handleLayout}
        style={[styles.container, { opacity: loading ? 0.6 : 1 }]}
        pointerEvents={loading ? 'none' : 'auto'}>
        <Animated.View
          style={[
            styles.slider,
            {
              backgroundColor: theme.colors.primary,
              width: optionWidth,
              transform: [{ translateX }],
            },
          ]}
        />

        {options.map(option => {
          const isActive = option.id === selectedId;
          return (
            <TouchableWithoutFeedback
              key={option.id}
              onPress={() =>
                !loading && selectedId !== option.id
                  ? onChange(option.id)
                  : null
              }>
              <View style={[styles.option, { width: optionWidth }]}>
                <Text
                  style={[
                    styles.label,
                    {
                      color: isActive
                        ? theme.colors.background
                        : theme.colors.primary,
                    },
                  ]}>
                  {option.title}
                </Text>
              </View>
            </TouchableWithoutFeedback>
          );
        })}
      </View>
    </View>
  );
};

export default AnimatedToggleSwitch;
