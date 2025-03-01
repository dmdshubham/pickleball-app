import {
  Alignment,
  Color,
  Dimension,
  FlexDirection,
  Percentages,
  Position,
  Spacing,
} from '@constants/common';
import { DarkTheme, LightTheme } from '@styles/theme/theme';
import { StyleSheet } from 'react-native';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    cardView: {
      paddingHorizontal: Spacing.medium4,
      marginHorizontal: Spacing.medium1,
    },
    padding24: {
      padding: Spacing.large3,
      marginBottom: Spacing.spacing120,
    },
    saveStyle: {
      position: Position.absolute,
      bottom: Dimension.xxSmall3,
      width: Percentages.percent88,
      alignSelf: Alignment.center,
      backgroundColor: Color.black,
    },
    stepCountView: {
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_between,
      alignItems: Alignment.center,
      paddingRight: Spacing.medium4,
    },
    innerStepView: {
      flexDirection: FlexDirection.row,
      marginTop: Spacing.small4,
    },
    textStep: {
      marginLeft: Spacing.small2,
      marginRight: Spacing.medium1,
      color: Color.arcticLime,
    },
    progressView: { width: Percentages.percent80 },
    rightArrow: {
      height: Spacing.xxLarge1,
      width: Spacing.xxLarge1,
      borderRadius: Spacing.large1,
      justifyContent: Alignment.center,
      alignItems: Alignment.center,
      backgroundColor: Color.arcticLime,
    },
  });
