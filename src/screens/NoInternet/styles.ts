import {
  Alignment,
  BorderRadius,
  Color,
  Fonts,
  FontWeight,
  Percentages,
  Position,
  Spacing,
} from '@constants/common';
import { DarkTheme } from '@react-navigation/native';
import { LightTheme } from '@styles/theme/theme';
import { StyleSheet } from 'react-native';

export const createStyles = (theme: typeof DarkTheme | typeof LightTheme) =>
  StyleSheet.create({
    container: { flex: Spacing.xSmall1, position: Position.absolute },
    modalContainer: {
      backgroundColor: theme.colors.background,
      justifyContent: Alignment.center,
      alignItems: Alignment.center,
      paddingHorizontal: Spacing.medium3,
      paddingVertical: Spacing.large2,
      borderRadius: BorderRadius.small3,
      width: Percentages.percent90,
    },
    modalWrapper: {
      justifyContent: Alignment.center,
      alignItems: Alignment.center,
      flex: Spacing.xSmall1,
      backgroundColor: Color.transparentBlack80Percent,
    },
    detailText: {
      textAlign: Alignment.center,
      marginTop: Spacing.medium1,
      fontWeight: FontWeight.medium,
    },
    tryAgainButton: {
      width: Percentages.percent75,
      alignSelf: Alignment.center,
      backgroundColor: theme.colors.primary,
      marginTop: Spacing.medium4,
    },
    buttonTitle: {
      fontFamily: Fonts.workSansMedium,
      fontWeight: FontWeight.medium,
    },
    titleText: {
      fontWeight: FontWeight.medium,
    },
  });
