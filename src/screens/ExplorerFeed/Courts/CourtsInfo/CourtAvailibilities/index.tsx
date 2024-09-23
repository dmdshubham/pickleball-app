import React from 'react';
import { View } from 'react-native';
import Text from '@components/Text';
import { Fonts } from '@constants/common';
import {
  dayAbbreviations,
  formatTime,
  getCurrentDay,
} from '@utils/commonUtils';
import { styles } from './styles';
import { CourtAvailabilitiesProps } from '../../types';

const CourtAvailabilities = ({ item }: CourtAvailabilitiesProps) => {
  const currentDay = getCurrentDay();
  const isToday = item.day === currentDay;

  return (
    <View style={styles.container}>
      <Text
        content={dayAbbreviations[item.day.toLowerCase()]}
        style={[styles.day, { fontFamily: isToday ? Fonts.sfProBold : Fonts.sfProRegular }]}
      />
      <Text
        content={`${formatTime(item.start_time)} - ${formatTime(item.end_time)}`}
        style={[styles.time, { fontFamily: isToday ? Fonts.sfProBold : Fonts.sfProRegular }]}
      />
    </View>
  );
};

export default CourtAvailabilities;
