import {
  Alignment,
  FlexDirection,
  Percentages,
  Spacing,
  Width,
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
    marginTopMedium3: {
      marginTop: Spacing.medium3,
    },
    eventName: {
      width: Percentages.percent92,
    },
  });
