import { StyleSheet, TextStyle, ViewStyle } from 'react-native';
import {
  Alignment,
  BorderRadius,
  BorderWidth,
  Color,
  FlexDirection,
  Fonts,
  FontSizes,
  FontWeight,
  Percentages,
  Spacing,
} from '@constants/common';
import { isAndroid } from '@constants/platform';
import { Overflow } from '@enums/ENUM';
import { CalendarProps } from 'react-native-calendars';
import { rf } from '@utils/commonUtils';

export const styles = StyleSheet.create({
  daySubContainer: {
    flexDirection: FlexDirection.column,
    justifyContent: Alignment.center,
    alignSelf: Alignment.stretch,
    width: Percentages.percent30,
  },
  monthSubContainer: {
    flexDirection: FlexDirection.column,
    justifyContent: Alignment.center,
    width: Percentages.hundred,
  },
  dateContainer: {
    paddingVertical: Spacing.medium1,
    marginTop: Spacing.medium1,
    marginBottom: Spacing.medium1,
  },
  calendarModal: {
    backgroundColor: Color.transparentBlack80Percent,
    height: Percentages.hundred,
    width: Percentages.hundred,
    paddingHorizontal: Spacing.large2,
    justifyContent: Alignment.center,
  },
  dateTextContainer: {
    paddingVertical: Spacing.medium1,
    marginBottom: Spacing.medium1,
    borderBottomWidth: BorderWidth.borderWidth2,
    borderColor: Color.borderColor,
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    justifyContent: Alignment.space_between,
  },
  calendarStyle: {
    borderRadius: BorderRadius.small4,
    backgroundColor: Color.chineseBlack,
    padding: Spacing.small2,
    overflow: Overflow.HIDDEN,
  },
  crossIconbutton: {
    alignSelf:Alignment.flex_end,
    padding:Spacing.small2,
    marginBottom:Spacing.small4,
  },
});
const baseViewStyle: ViewStyle = {
    paddingVertical: Spacing.small4,
    borderBottomWidth: BorderWidth.small1,
    borderBottomColor: Color.gray,
    paddingRight: Spacing.xxxLarge3,
};

const baseTextStyle: TextStyle = {
    fontSize: FontSizes.fontLarge2,
    color: Color.white,
    fontFamily: Fonts.workSansMedium,
};

export const pickerSelectStyles = StyleSheet.create({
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

export const pickerDisabledStyles = StyleSheet.create({
  inputIOS: {
    ...baseViewStyle,
    ...baseTextStyle,
  },
  inputAndroid: {
    ...baseViewStyle,
    ...baseTextStyle,
  },
  placeholder: { color: Color.gray },
});

export const CalendarThemeStyle: CalendarProps['theme'] = {
  selectedDayBackgroundColor: Color.purpleBlue,
  arrowColor: Color.white,
  calendarBackground: Color.chineseBlack,
  monthTextColor: Color.white,
  textMonthFontWeight: FontWeight.medium,
  contentStyle: {
    borderRadius: BorderRadius.medium2,
  },
  textDayStyle: {
    fontSize: rf(FontSizes.fontMedium1),
    fontWeight: FontWeight.medium,
    color: Color.white,
  },
  textDisabledColor: Color.dimGray,
  textSectionTitleColor: Color.white,
  textDayHeaderFontWeight: FontWeight.medium,
};
