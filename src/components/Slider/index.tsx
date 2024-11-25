import { windowWidth } from '@constants/common';
import React, { useEffect, useState } from 'react';
import { View, PanResponder } from 'react-native';
import { styles } from './styles';
import { SliderValues } from '@enums/ENUM';

interface SliderProps {
  min?: number,
  max?: number,
  initialValue?: number,
  onValueChange?: (value: number) => void;
  sliderValue?: number;
}

const Slider = ({ 
  min = SliderValues.MIN, 
  max = SliderValues.MAX, 
  initialValue = SliderValues.MIN, 
  onValueChange,
  sliderValue
}: SliderProps) => {
  const [value, setValue] = useState(initialValue);
  const trackWidth = windowWidth - 50;
  const thumbSize = 40;
  let startValue = value;

  useEffect(() => {
    if (sliderValue) {
      setValue(sliderValue);
    }
  }, [sliderValue]);

  const panResponder = PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onMoveShouldSetPanResponder: () => true,
    onPanResponderGrant: () => {
      startValue = value;
    },
    onPanResponderMove: (evt, gestureState) => {
      const newValue = Math.min(Math.max(startValue + (gestureState.dx / trackWidth) * (max - min), min), max);

      if (onValueChange) {
        onValueChange(newValue);
        setValue(newValue);
      }
    },
    onPanResponderRelease: () => {
    },
  });

  const leftPosVal = () => {
    const leftVal = ((value - min) / (max - min)) * trackWidth - thumbSize / 2;
    return leftVal;
  };

  const filledTrackWidth = () => {
    return ((value - min) / (max - min)) * trackWidth;
  };

  return (
    <View style={styles.container}>
      <View style={[{ width: trackWidth }, styles.inActiveTrack]}>
        <View style={[{ width: filledTrackWidth() }, styles.activeTrack ]} />
      </View>
      <View
        style={[
          styles.thumb,
          {
            left: leftPosVal()
          },
        ]}
        {...panResponder.panHandlers}
      />
    </View>
  );
};

export default Slider;
