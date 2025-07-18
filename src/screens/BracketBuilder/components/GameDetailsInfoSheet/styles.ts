import {
  Alignment,
  BorderRadius,
  FlexDirection,
  Fonts,
  FontSizes,
  Percentages,
  Spacing,
} from '@constants/common';
import { DarkTheme, LightTheme } from '@styles/theme/theme';
import { StyleSheet } from 'react-native';

export const createStyle = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    updateSheetContainer: {
      paddingHorizontal: Spacing.xxSmall,
    },
    updateSheetHeader: {
      paddingHorizontal: Spacing.medium4,
      paddingVertical: Spacing.medium4,
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      justifyContent: Alignment.space_between,
      backgroundColor: theme.colors.cardLocationBg,
      marginBottom: Spacing.medium1,
      borderTopLeftRadius: Spacing.large3,
      borderTopRightRadius: Spacing.large3,
    },
    sheetContentWrapper: {
      paddingHorizontal: Spacing.large3,
      paddingBottom: Spacing.large3,
    },
    marginTopSmall4: {
      marginTop: Spacing.small4,
    },
    eventName: {
      width: Percentages.percent92,
    },
    headingText: {
      backgroundColor: theme.colors.cardBackground,
      paddingHorizontal: Spacing.medium2,
      paddingVertical: Spacing.small2,
      borderRadius: BorderRadius.large50,
      alignSelf: Alignment.flex_start,
      marginTop: Spacing.medium3,
    },
    buttonTitleStyle: {
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontSmall4,
    },
    buttonStyle: {
      height: Spacing.xLarge2,
    },
    buttonView: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      justifyContent: Alignment.space_between,
      marginTop: Spacing.small3,
      marginBottom: Spacing.small3,
    },
  });
