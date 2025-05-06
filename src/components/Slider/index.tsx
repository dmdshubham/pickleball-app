import React, { useEffect, useState, useCallback, useRef } from 'react';
import { View, PanResponder } from 'react-native';
import debounce from 'lodash.debounce';
import { Dimension, Height, PAYWALL_OFFERINGS, Timeout, Width, windowWidth } from '@constants/common';
import { createStyles } from './styles';
import { SliderValues } from '@enums/ENUM';
import { useTheme } from '@styles/theme/ThemeProvider';
import { usePaywall } from '@hooks/usePaywall';

interface SliderProps {
  min?: number;
  max?: number;
  initialValue?: number;
  onValueChange?: (value: number) => void;
  sliderValue?: number;
}

const Slider = ({
  min = SliderValues.MIN,
  max = SliderValues.MAX,
  initialValue = SliderValues.DEFAULT,
  onValueChange,
  sliderValue,
}: SliderProps) => {
  const [value, setValue] = useState(initialValue);
  const trackWidth = windowWidth - Width.width50;
  const thumbSize = Dimension.xxSmall4;
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const { triggerPaywall } = usePaywall();
  const isResetting = useRef(false);

  const debouncedUpdate = useCallback(
    debounce(async (newValue: number) => {
      if (onValueChange) {
           onValueChange(newValue);
        // if (newValue > SliderValues.PAYWALL_VALUE) {
        //   isResetting.current = true;
        //   triggerPaywall({
        //     offeringKey: PAYWALL_OFFERINGS.SEARCH_DISTANCE,
        //     onAlreadySubscribed: () => {
        //       onValueChange(newValue);
        //       isResetting.current = false;
        //     },
        //     onClose: () => {
        //       setValue(SliderValues.PAYWALL_VALUE);
        //       onValueChange(SliderValues.PAYWALL_VALUE);
        //       isResetting.current = false;
        //     },
        //   });
        // } else {
        //   onValueChange(newValue);
        // }
      }
    }, Timeout.timeout100),
    [onValueChange]
  );

  useEffect(() => {
    if (typeof sliderValue === 'number') {
      setValue(sliderValue);
    }
  }, [sliderValue]);

  const panResponder = PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onMoveShouldSetPanResponder: () => true,
    onPanResponderMove: (evt, gestureState) => {
      if (isResetting.current) return;

      const dx = gestureState.dx;
      const newValue = Math.min(
        Math.max(value + (dx / trackWidth) * (max - min), min),
        max
      );

      setValue(newValue);
      debouncedUpdate(newValue);
    },
  });

  const leftPos = () => {
    const left = ((value - min) / (max - min)) * trackWidth - thumbSize / 2;
    return Math.max(0, Math.min(left, trackWidth + Height.height1));
  };

  const filledTrack = () => {
    return ((value - min) / (max - min)) * trackWidth;
  };

  return (
    <View style={styles.container}>
      <View style={[styles.inActiveTrack, { width: trackWidth }]}>
        <View style={[styles.activeTrack, { width: filledTrack() }]} />
      </View>
      <View
        style={[
          styles.thumb,
          {
            left: leftPos(),
            width: thumbSize,
            height: thumbSize,
          },
        ]}
        {...panResponder.panHandlers}
      />
    </View>
  );
};

export default Slider;
