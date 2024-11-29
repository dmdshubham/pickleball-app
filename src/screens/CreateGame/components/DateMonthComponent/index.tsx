import React, { useState } from 'react';
import { View } from 'react-native';
import { Labels, Placeholders } from '@constants/labels';
import Text from '@components/Text';
import { Color, DateFormat, Fonts, FontSizes } from '@constants/common';
import RNPickerSelect from 'react-native-picker-select';
import moment from 'moment';
import { pickerSelectStyles, styles, pickerDisabledStyles } from './styles';
import { ArrowDown } from '@assets/images';

const DateMonthComponent = ({
  setSelectedDay,
  selectedDay,
  setSelectedMonth,
  selectedMonth,
}: any) => {
  const [month, setMonth] = useState<number>(Placeholders.PLACEHOLDER_ZERO_NUMBER);
  const months = Array.from({ length: 12 }, (_, i) => ({
    label: moment().month(i).format(DateFormat.MMM),
    value: i + 1,
    key: i + 1,
  }));

  {
    /* TODO: UPDATE THE DAYS FUINCTION ON THE BASIS OF THE MONTH SELECTED. */
  }
  const days = (month: number, year: number) => {
  const totalDays = moment(`${year}-${month}`, DateFormat.YYYY_MM).daysInMonth();
  return Array.from({ length: totalDays }, (_, i) => ({
    label: `${i + 1}`,
    value: i + 1,
    key: i + 1,
  }));
  };

  const renderIcon = () => (
    <View style={styles.iconContainer}>
      <ArrowDown />
    </View>
  );
  
  const dayDisabled = month == Placeholders.PLACEHOLDER_ZERO_NUMBER;

  return (
    <View style={styles.dateContainer}>
      {/* TODO: AS PER DISCUSSCSION WITH LOVEPREET I HAVE SWAPED THE MONTH AND DAY DROPDOWN FOR THE VALIDATON. */}
      <View style={styles.monthSubContainer}>
        <Text
          content={'Labels.onboarding.Month'}
          fontFamily={Fonts.workSansMedium}
          fontSize={FontSizes.fontMedium1}
          style={styles.textStyle}
        />
        <RNPickerSelect
          onValueChange={value => {
            setSelectedMonth(value);
            setMonth(value);
          }}
          items={months}
          style={pickerSelectStyles}
          Icon={renderIcon}
          useNativeAndroidPickerStyle={false}
          placeholder={{ label: Labels.onboarding.Month, value: Placeholders.PLACEHOLDER_ZERO }}
          value={selectedMonth}
        />
      </View>
      <View style={styles.daySubContainer}>
        <Text
          content={'Labels.onboarding.Day'}
          fontFamily={Fonts.workSansMedium}
          fontSize={FontSizes.fontMedium1}
          style={styles.textStyle}
          color={dayDisabled ? Color.gray : Color.white}
        />
        <RNPickerSelect
          disabled={dayDisabled}
          onValueChange={value => setSelectedDay(value)}
          items={days(month ?? selectedMonth, moment().year())}
          style={dayDisabled ? pickerDisabledStyles : pickerSelectStyles}
          Icon={renderIcon}
          useNativeAndroidPickerStyle={false}
          placeholder={{ label: Labels.onboarding.Day, value: Placeholders.PLACEHOLDER_ZERO }}
          value={selectedDay}
        />
      </View>
    </View>
  );
};
export default DateMonthComponent;
