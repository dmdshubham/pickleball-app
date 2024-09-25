import React, { useCallback, useState } from 'react';
import { TouchableOpacity, View } from 'react-native';
import { CalendarHeadingProps } from '../types';
import { styles } from './styles';
import Text from '@components/Text';
import { Fonts, FontSizes } from '@constants/common';
import globalStyles from '@styles/globalStyles';
import { ArrowCircleLeft, ArrowCircleRight } from '@assets/images';

const CalendarHeading = ({
  monthAndWeekText,
  onPressNext,
  onPressPrevious,
  disabledPrevious,
  disabledNext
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
        <TouchableOpacity disabled={disabledPrevious} activeOpacity={0.7} onPress={onPressPrevious}>
          <ArrowCircleLeft strokeWidth={2} />
        </TouchableOpacity>
        <TouchableOpacity disabled={disabledNext} activeOpacity={0.7} onPress={onPressNext}>
          <ArrowCircleRight strokeWidth={2} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default CalendarHeading;
