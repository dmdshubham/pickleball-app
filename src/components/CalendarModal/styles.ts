import {
  Alignment,
  BorderRadius,
  BorderWidth,
  Color,
  FlexDirection,
  FontSizes,
  FontWeight,
  Percentages,
  Spacing,
} from '@constants/common';
import { Overflow } from '@enums/ENUM';
import { DarkTheme } from '@react-navigation/native';
import { LightTheme } from '@styles/theme/theme';
import { rf, rw } from '@utils/commonUtils';
import { StyleSheet } from 'react-native';
import { CalendarProps } from 'react-native-calendars';

export const createStyle = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    calendarModal: {
      backgroundColor: Color.transparentBlack80Percent,
      height: Percentages.hundred,
      width: Percentages.hundred,
      paddingHorizontal: Spacing.large2,
      justifyContent: Alignment.center,
    },
    calendarModalBackground: {
      backgroundColor: Color.transparent,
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
      backgroundColor: theme.colors.background,
      padding: Spacing.small2,
      overflow: Overflow.HIDDEN,
    },
    crossIconbutton: {
      alignSelf: Alignment.flex_end,
      padding: Spacing.small2,
      marginBottom: Spacing.small4,
    },
    transparentTextButton: {
      marginBottom: rw(Spacing.medium3),
      alignSelf: Alignment.center,
    },
    buttonTitleStyle: {
      fontWeight: FontWeight.medium,
    },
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
