import React, { useEffect, useState, useCallback } from 'react';
import { View } from 'react-native';
import debounce from 'lodash.debounce';
import {
  CountInt,
  Height,
  Timeout,
  Width,
  windowWidth,
} from '@constants/common';
import { createStyles } from './styles';
import { SliderValues } from '@enums/ENUM';
import { useTheme } from '@styles/theme/ThemeProvider';
import MultiSlider from '@ptomasroos/react-native-multi-slider';
import Text from '@components/Text';

interface SliderProps {
  min: number;
  max: number;
  defaultValue: number[];
  onValueChange?: (value: number[]) => void;
  multisliderTitle: string;
  stepValue?: number;
  showDecimal?: boolean;
}

const MultiSliderComponent = ({
  min,
  max,
  defaultValue,
  onValueChange,
  multisliderTitle,
  stepValue = 1,
  showDecimal = false,
}: SliderProps) => {
  const [multiSliderValue, setMultiSliderValue] = useState(defaultValue);
  const trackWidth = windowWidth - CountInt.count10 - Width.width50;
  const thumbSize = Height.height24;
  const { theme } = useTheme();
  const styles = createStyles(theme);

  useEffect(() => {
    setMultiSliderValue(defaultValue);
  }, [defaultValue]);

  const debouncedUpdate = useCallback(
    debounce(async newValue => {
      if (onValueChange) {
        // TODO: just for the testing purpose trigger the paywall
        // time being commenting out and actual functionality will add lateron
        // if(newValue > 80){
        //   const success = await presentPaywall(currentOffering, PAYWALL_OFFERINGS.SEARCH_DISTANCE);
        // }
        onValueChange(newValue);
      }
    }, Timeout.timeoutHalfSec),
    [onValueChange],
  );

  //   useEffect(() => {
  //     if (sliderValue) {
  //       setValue(sliderValue);
  //     }
  //   }, [sliderValue]);

  const filledTrack = () => {
    return ((value - min) / (max - min)) * trackWidth;
  };

  const multiSliderValuesChange = values => {
    setMultiSliderValue(values);
    debouncedUpdate(values);
  };

  return (
    <View>
      <Text content={multisliderTitle} style={styles.sectionBlockTitleText} />
      <View style={styles.valueContainer}>
        <Text
          content={
            showDecimal
              ? multiSliderValue[0]?.toFixed(1)?.toString()
              : multiSliderValue[0]?.toString()
          }
          style={styles.sectionBlockValueText}
        />
        <Text
          content={
            showDecimal
              ? multiSliderValue[1]?.toFixed(1)?.toString()
              : multiSliderValue[1]?.toString()
          }
          style={styles.sectionBlockValueText}
        />
      </View>
      <MultiSlider
        values={multiSliderValue}
        sliderLength={trackWidth}
        onValuesChange={multiSliderValuesChange}
        min={min}
        max={max}
        step={stepValue}
        allowOverlap={false}
        snapped
        selectedStyle={[styles.activeTrack, { width: trackWidth }]}
        unselectedStyle={[styles.inActiveTrack, { width: filledTrack }]}
        containerStyle={styles.container}
        customMarker={() => <View style={styles.thumb} />}
      />
    </View>
  );
};

export default React.memo(MultiSliderComponent);
