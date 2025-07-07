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
import { LightTheme, DarkTheme } from '@styles/theme/theme';
import { rf, rw } from '@utils/commonUtils';
import { StyleSheet } from 'react-native';
import { CalendarProps } from 'react-native-calendars';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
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

export const CalendarThemeStyle = (
  theme: typeof LightTheme | typeof DarkTheme
) => ({
  selectedDayBackgroundColor: theme.colors.primary,
  arrowColor: theme.colors.primary,
  calendarBackground: theme.colors.background,
  monthTextColor: theme.colors.primary,
  textMonthFontWeight: FontWeight.medium,
  contentStyle: {
    borderRadius: BorderRadius.medium2,
  },
  textDayStyle: {
    fontSize: rf(FontSizes.fontMedium1),
    fontWeight: FontWeight.medium,
    color: theme.colors.text,
  },
  textDisabledColor: Color.dimGray,
  textSectionTitleColor: theme.colors.primary,
  textDayHeaderFontWeight: FontWeight.medium,
  backgroundColor: theme.colors.background,
  selectedDayTextColor: theme.colors.background,
  todayTextColor: theme.colors.primary,
});
