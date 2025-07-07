import {
  Alignment,
  BorderWidth,
  Color,
  Dimension,
  FlexDirection,
  Fonts,
  FontSizes,
  FontWeight,
  Height,
  Percentages,
  Spacing,
  Thickness,
  Width,
} from '@constants/common';
import { StyleSheet } from 'react-native';

import { LightTheme, DarkTheme } from '@styles/theme/theme';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    userContainer: {
      borderTopColor: theme.colors.border,
      borderTopWidth: Thickness.small1,
      paddingLeft: Spacing.medium4,
    },
    safeAreaContainer: {
      flex: Dimension.xxxxSmall2,
      backgroundColor: theme.colors.background,
    },
    headingContainer: {
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_between,
      paddingHorizontal: Spacing.medium4,
      paddingVertical: Spacing.medium4,
    },
    headerTitle: {
      fontFamily: Fonts.workSansMedium,
      fontWeight: FontWeight.semiBold,
      fontSize: FontSizes.fontMedium3,
      color: theme.colors.text,
      lineHeight: Height.height24,
    },
    addPlayerText: {
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontMedium1,
      color: theme.colors.scheduleTitle,
      lineHeight: Height.height24,
    },
    headerStyle: {
      backgroundColor: theme.colors.background,
      paddingVertical: Spacing.medium1,
      paddingHorizontal: Spacing.medium4,
    },
    container: {
      flex: Dimension.xxxxSmall2,
      backgroundColor: theme.colors.background,
    },
    animatedContainer: {
      flexDirection: FlexDirection.row,
      height: Percentages.hundred,
    },
    deleteContainer: {
      backgroundColor: Color.backgroundDelete,
      justifyContent: Alignment.center,
      alignItems: Alignment.center,
      width: Width.width80,
      height: Percentages.hundred,
    },
    editContainer: {
      backgroundColor: Color.backgroundEdit,
      justifyContent: Alignment.center,
      alignItems: Alignment.center,
      width: Width.width80,
      height: Percentages.hundred,
    },
    searchContainer: {
      paddingHorizontal: Spacing.medium4,
      borderRadius: Spacing.medium2,
      marginHorizontal: Spacing.medium3,
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_between,
      borderWidth: BorderWidth.small1,
      borderColor: theme.colors.borderLine,
      height: Spacing.xxxLarge3,
      alignItems: Alignment.center,
      marginTop: Spacing.small3,
      marginBottom: Spacing.medium4,
    },
    inputContainer: {
      width: Percentages.percent80,
      justifyContent: Alignment.center,
      height: Height.height30,
    },
    searchInput: {
      fontSize: FontSizes.fontMedium1,
      fontFamily: Fonts.interRegular,
      paddingVertical: Spacing.xxSmall,
    },
  });
