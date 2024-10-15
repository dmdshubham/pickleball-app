import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { CalendarHeadingProps } from '../types';
import { styles } from './styles';
import Text from '@components/Text';
import { Fonts, FontSizes, Opacity, Thickness } from '@constants/common';
import globalStyles from '@styles/globalStyles';
import { ArrowCircleLeft, ArrowCircleRight } from '@assets/images';

const CalendarHeading = ({
  monthAndWeekText,
  onPressNext,
  onPressPrevious,
  disabledPrevious,
  disabledNext,
}: CalendarHeadingProps) => {
  return (
    <View style={styles.container}>
      <View style={globalStyles.flex1}>
        <Text
          content={monthAndWeekText}
          fontFamily={Fonts.workSansMedium}
          fontSize={FontSizes.fontMedium5}
        />
      </View>
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          disabled={disabledPrevious}
          activeOpacity={Opacity.opacity7}
          onPress={onPressPrevious}>
          <ArrowCircleLeft
            strokeOpacity={disabledPrevious ? Opacity.opacity4 : Thickness.small1}
            strokeWidth={Thickness.small2}
          />
        </TouchableOpacity>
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
    </View>
  );
};

export default CalendarHeading;
