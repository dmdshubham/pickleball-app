import {
  Alignment,
  Color,
  FlexDirection,
  Fonts,
  FontSizes,
  FontWeight,
  Percentages,
  Spacing,
} from '@constants/common';
import { DarkTheme, LightTheme } from '@styles/theme/theme';
import { StyleSheet } from 'react-native';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    centeredView: {
      flex: 1,
      justifyContent: Alignment.flex_end,
      alignItems: Alignment.center,
      opacity: 0.85,
      backgroundColor: Color.dimGray,
    },
    modalView: {
      width: Percentages.hundred,
      backgroundColor: theme.colors.background,
      borderTopStartRadius: Spacing.large3,
      borderTopEndRadius: Spacing.large3,
      padding: Spacing.large3,
      shadowColor: theme.colors.background,
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.25,
      shadowRadius: 4,
      elevation: 5,
    },
    btnLogin: {
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_between,
      marginVertical: Spacing.medium3,
    },
    spacing16: {
      marginRight: Spacing.medium4,
    },
    uploadImages: {
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_between,
    },
    width70: {
      width: Percentages.percent70,
    },
    paddingLeft50: {
      paddingLeft: Spacing.xxxLarge4,
    },
    heading: {
      color: theme.colors.text,
      fontSize: FontSizes.fontMedium5,
      fontFamily: Fonts.workSansMedium,
      fontWeight: FontWeight.semiBold,
      marginBottom: Spacing.large3,
    },
  });
