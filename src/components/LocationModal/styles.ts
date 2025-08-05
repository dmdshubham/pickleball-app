import {
  Alignment,
  BorderRadius,
  Dimension,
  FlexDirection,
  Fonts,
  FontSizes,
  FontWeight,
  Height,
  Opacity,
  Percentages,
  PointValue,
  Spacing,
} from '@constants/common';
import { LightTheme, DarkTheme } from '@styles/theme/theme';
import { StyleSheet } from 'react-native';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    points: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
    },
    marginBottom11: {
      marginBottom: PointValue.point11_5,
    },
    normalText: {
      color: theme.colors.text,
      fontSize: FontSizes.fontSmall2,
      lineHeight: Spacing.medium3,
      fontFamily: Fonts.sfProRegular,
    },
    marfinLeft8: {
      marginLeft: Spacing.small4,
    },
    centeredView: {
      flex: Spacing.xSmall1,
      justifyContent: Alignment.flex_end,
      paddingTop: Spacing.xxLarge3,
      alignItems: Alignment.center,
      backgroundColor: 'rgba(103, 101, 109, 0.7)',
    },
    modalView: {
      width: Percentages.hundred,
      backgroundColor: theme.colors.background,
      borderTopStartRadius: Spacing.large3,
      borderTopEndRadius: Spacing.large3,
      shadowColor: theme.colors.background,
      shadowOffset: {
        width: Dimension.xxxxSmall1,
        height: Spacing.small1,
      },
      shadowOpacity: Opacity.opacity2,
      shadowRadius: BorderRadius.small2,
      elevation: Height.height5,
      paddingBottom: Dimension.medium1,
      maxHeight: Percentages.percent90,
    },
    largePadding: {
      padding: Spacing.large3,
    },
    bottomLargePadding: {
      paddingBottom: Spacing.xxxxLarge2,
    },
    primaryText: {
      color: theme.colors.text,
      fontSize: FontSizes.fontLarge6,
      lineHeight: Spacing.xxLarge3,
      fontFamily: Fonts.workSansMedium,
      fontWeight: FontWeight.medium,
    },
    extraStyle: {
      marginBottom: Spacing.medium4,
      width: Percentages.percent80,
    },
    subHeading: {
      fontFamily: Fonts.sfProRegular,
      fontSize: FontSizes.fontMedium1,
      color: theme.colors.text,
      lineHeight: Spacing.large3,
      marginTop: Spacing.small4,
    },
    marginBottom16: {
      marginBottom: Spacing.medium4,
    },
    header2: {
      fontSize: FontSizes.fontMedium1,
      lineHeight: Spacing.large3,
      fontFamily: Fonts.workSansMedium,
      fontWeight: FontWeight.medium,
    },
    bgBlack: {
      backgroundColor: theme.colors.background,
    },
  });
