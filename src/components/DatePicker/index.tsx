import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ViewStyle, TextStyle, Platform } from 'react-native';
import RNPickerSelect from 'react-native-picker-select';
import moment from 'moment';
import { faChevronDown } from '@fortawesome/pro-regular-svg-icons';
import Icon from '../../components/Icon';
import { Alignment, BorderWidth, Color, DateFormat, FlexDirection, FontSizes, FontWeight, Fonts, IconSize, Spacing } from '../../constants/common';
import { isAndroid } from '../../constants/platform';

interface DatePickerProps {
    onAgeChange: () => void;
}

const baseViewStyle: ViewStyle = {
  paddingVertical: Spacing.small4,
  borderBottomWidth: BorderWidth.small1,
  borderBottomColor: Color.gray,
  paddingRight: Spacing.xxxLarge3,
};

const baseTextStyle: TextStyle = {
  fontSize: FontSizes.fontMedium1,
  color: Color.white,
  fontFamily: Fonts.workSans,
  fontWeight: FontWeight.bold,
};

const DatePicker = ({ onAgeChange }: DatePickerProps) => {
  const [selectedDay, setSelectedDay] = useState(null);
  const [selectedMonth, setSelectedMonth] = useState(null);
  const [selectedYear, setSelectedYear] = useState(null);
  const [age, setAge] = useState(null);

  const days = Array.from({ length: 31 }, (_, i) => ({ label: `${i + 1}`, value: i + 1 }));
  const months = Array.from({ length: 12 }, (_, i) => ({ label: moment().month(i).format('MMM'), value: i + 1 }));
  const years = Array.from({ length: 100 }, (_, i) => ({ label: `${2024 - i}`, value: 2024 - i }));

  useEffect(() => {
    if (selectedYear === null || selectedMonth === null || selectedDay === null) {
      setAge(null);
      onAgeChange(null);
    } else {
      const birthDate = moment(`${selectedYear}-${selectedMonth}-${selectedDay}`, DateFormat.YYYY_MM_DD);
      const currentAge = moment().diff(birthDate, 'years');
      setAge(currentAge);
      onAgeChange(currentAge);
    }

  }, [selectedDay, selectedMonth, selectedYear, onAgeChange]);

  const renderIcon = () => (
    <View style={styles.iconContainer}>
      <Icon iconName={faChevronDown} size={IconSize.medium4} color={Color.white} />
    </View>
  );

  return (
    <View>
      <View style={styles.container}>
        <View style={styles.subContainer}>
          <Text style={styles.textStyle}>Day</Text>
          <RNPickerSelect
            onValueChange={(value) => setSelectedDay(value)}
            items={days}
            style={pickerSelectStyles}
            placeholder={{ label: '00', value: null }}
            Icon={renderIcon}
            useNativeAndroidPickerStyle={false}
          />
        </View>
        <View style={styles.subContainer}>
          <Text style={styles.textStyle}>Month</Text>
          <RNPickerSelect
            onValueChange={(value) => setSelectedMonth(value)}
            items={months}
            style={pickerSelectStyles}
            placeholder={{ label: 'Month', value: null }}
            Icon={renderIcon}
            useNativeAndroidPickerStyle={false}
          />
        </View>
        <View style={styles.subContainer}>
          <Text style={styles.textStyle}>Year</Text>
          <RNPickerSelect
            onValueChange={(value) => setSelectedYear(value)}
            items={years}
            style={pickerSelectStyles}
            placeholder={{ label: '0000', value: null }}
            Icon={renderIcon}
            useNativeAndroidPickerStyle={false}
          />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: FlexDirection.row,
    justifyContent: 'space-between',
    alignItems: Alignment.center,
    padding: Spacing.medium1,
    marginTop: Spacing.large3,
    marginBottom: Spacing.large3
  },
  subContainer: {
    flexDirection: FlexDirection.column,
    justifyContent: Alignment.center,
    alignSelf: Alignment.stretch
  },
  textStyle: {
    color: Color.white,
    fontFamily: Fonts.workSans,
    fontSize: FontSizes.fontMedium1,
    fontWeight: FontWeight.medium,
    marginBottom: Spacing.small3
  },
  iconContainer: {
    paddingTop: isAndroid ? Spacing.medium4 : Spacing.small4
  }
});
const pickerSelectStyles = StyleSheet.create({
  inputIOS: {
    ...baseViewStyle,
    ...baseTextStyle,
  },
  inputAndroid: {
    ...baseViewStyle,
    ...baseTextStyle,
  },
  placeholder: { color: Color.cadetGrey },
});

export default DatePicker;
