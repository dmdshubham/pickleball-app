import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { CalendarHeadingProps } from '../types';
import { styles } from './styles';
import Text from '@components/Text';
import { Fonts, FontSizes, Thickness } from '@constants/common';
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
          activeOpacity={0.7}
          onPress={onPressPrevious}>
          <ArrowCircleLeft
            strokeOpacity={disabledPrevious ? 0.4 : Thickness.small1}
            strokeWidth={Thickness.small2}
          />
        </TouchableOpacity>
        <TouchableOpacity
          disabled={disabledNext}
          activeOpacity={0.7}
          onPress={onPressNext}>
          <ArrowCircleRight
            strokeOpacity={disabledNext ? 0.4 : Thickness.small1}
            strokeWidth={2}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default CalendarHeading;
