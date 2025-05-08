import React, { useEffect, useState, useCallback, useRef } from 'react';
import { View, PanResponder, Pressable, LayoutChangeEvent } from 'react-native';
import debounce from 'lodash.debounce';
import {
  Dimension,
  Height,
  Width,
  windowWidth,
  Timeout,
  PAYWALL_OFFERINGS,
  CountInt,
} from '@constants/common';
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
  step?: number;
}

const Slider = ({
  min = SliderValues.MIN,
  max = SliderValues.MAX,
  initialValue = SliderValues.DEFAULT,
  onValueChange,
  sliderValue,
  step = 1,
}: SliderProps) => {
  const [value, setValue] = useState(initialValue);
  const [trackWidth, setTrackWidth] = useState(windowWidth - Width.width50);
  const thumbSize = Dimension.xxSmall4;
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const { triggerPaywall } = usePaywall();
  const isResetting = useRef(false);

  const roundToStep = (val: number) => {
    return Math.round(val / step) * step;
  };

  const debouncedUpdate = useCallback(
    debounce((newValue: number) => {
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
    [onValueChange],
  );

  useEffect(() => {
    if (typeof sliderValue === 'number') {
      setValue(sliderValue);
    }
  }, [sliderValue]);

  const updateValueFromGesture = (dx: number) => {
    const newRawValue = value + (dx / trackWidth) * (max - min);
    const clamped = Math.max(min, Math.min(newRawValue, max));
    const steppedValue = roundToStep(clamped);
    setValue(steppedValue);
    debouncedUpdate(steppedValue);
  };

  const panResponder = PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onMoveShouldSetPanResponder: () => true,
    onPanResponderMove: (evt, gestureState) => {
      if (isResetting.current) return;
      updateValueFromGesture(gestureState.dx);
    },
  });

  const handleTrackPress = (event: any) => {
    const tapX = event.nativeEvent.locationX;
    const rawValue = min + (tapX / trackWidth) * (max - min);
    const steppedValue = roundToStep(Math.max(min, Math.min(rawValue, max)));
    setValue(steppedValue);
    debouncedUpdate(steppedValue);
  };

  const leftPos = () => {
    const left = ((value - min) / (max - min)) * trackWidth - thumbSize / 2;
    return Math.max(0, Math.min(left, trackWidth - thumbSize));
  };

  const filledTrack = () => {
    return ((value - min) / (max - min)) * trackWidth;
  };

  const onTrackLayout = (e: LayoutChangeEvent) => {
    setTrackWidth(e.nativeEvent.layout.width);
  };

  // Render step markers if step is greater than 10
  const renderStepMarkers = () => {
    if (step <= 10) return null;

    const markers = [];
    const numSteps = Math.floor((max - min) / step) + CountInt.count1;

    for (let i = 0; i < numSteps; i++) {
      const stepValue = min + i * step;
      if (stepValue <= max) {
        const position = ((stepValue - min) / (max - min)) * trackWidth;
        markers.push(
          <View
            key={`step-${i}`}
            style={[
              styles.stepMarker,
              {
                left: position,
              },
            ]}
          />,
        );
      }
    }

    return markers;
  };

  return (
    <View style={styles.container}>
      <Pressable
        onLayout={onTrackLayout}
        onPress={handleTrackPress}
        style={[styles.inActiveTrack, { width: trackWidth }]}>
        <View style={[styles.activeTrack, { width: filledTrack() }]} />
        {step > CountInt.count10 && renderStepMarkers()}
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
      </Pressable>
    </View>
  );
};

export default Slider;
