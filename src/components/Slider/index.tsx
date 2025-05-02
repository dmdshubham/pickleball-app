import React, { useEffect, useState, useCallback } from 'react';
import { View, PanResponder } from 'react-native';
import debounce from 'lodash.debounce';
import { Dimension, Height, PAYWALL_OFFERINGS, Timeout, Width, windowWidth } from '@constants/common';
import { createStyles } from './styles';
import { SliderValues } from '@enums/ENUM';
import { useTheme } from '@styles/theme/ThemeProvider';
import { presentPaywall } from '@utils/presentPaywall';
import { useRevenueCatHook } from '@hooks/useRevenueCatHook';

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
  initialValue = SliderValues.MIN,
  onValueChange,
  sliderValue,
}: SliderProps) => {
  const [value, setValue] = useState(initialValue);
  const trackWidth = windowWidth - Width.width50;
  const thumbSize = Dimension.xxSmall4;
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const { currentOffering } = useRevenueCatHook();
  
  const debouncedUpdate = useCallback(
    debounce(async (newValue: number) => {
      if (onValueChange) {
        // TODO: just for the testing purpose trigger the paywall
        // time being commenting out and actual functionality will add lateron
        // if(newValue > 80){
        //   const success = await presentPaywall(currentOffering, PAYWALL_OFFERINGS.SEARCH_DISTANCE);
        // }
        onValueChange(newValue);
      }
    }, Timeout.timeout100),
    [onValueChange],
  );

  useEffect(() => {
    if (sliderValue) {
      setValue(sliderValue);
    }
  }, [sliderValue]);

  const panResponder = PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onMoveShouldSetPanResponder: () => true,
    onPanResponderMove: (evt, gestureState) => {
      const dx = gestureState.dx;
      const newValue = Math.min(
        Math.max(value + (dx / trackWidth) * (max - min), min),
        max,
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
