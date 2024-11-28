import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import Text from '@components/Text';
import { Fonts, FontSizes, Opacity, Thickness } from '@constants/common';
import { ArrowCircleLeft, ArrowCircleRight } from '@assets/images';
import { CalendarHeadingProps } from '../types';
import { styles } from './styles';

const CalendarHeading = ({
  monthAndWeekText,
  onPressNext,
  onPressPrevious,
  disabledPrevious,
  disabledNext,
}: CalendarHeadingProps) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity
        disabled={disabledPrevious}
        activeOpacity={Opacity.opacity7}
        onPress={onPressPrevious}>
        <ArrowCircleLeft
          strokeOpacity={disabledPrevious ? Opacity.opacity4 : Thickness.small1}
          strokeWidth={Thickness.small2}
        />
      </TouchableOpacity>
      <Text
        content={monthAndWeekText}
        fontFamily={Fonts.workSansMedium}
        fontSize={FontSizes.fontMedium5}
      />
      <TouchableOpacity
        disabled={disabledNext}
        activeOpacity={Opacity.opacity7}
        onPress={onPressNext}>
        <ArrowCircleRight
          strokeOpacity={disabledNext ? Opacity.opacity4 : Thickness.small1}
          strokeWidth={Thickness.small2}
        />
      </TouchableOpacity>
    </View>
  );
};

export default CalendarHeading;
