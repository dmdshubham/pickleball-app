import { StyleSheet } from 'react-native';
import {
  Color,
  Spacing,
  FontSizes,
  Alignment,
  Fonts,
  Height,
} from '@constants/common';
import { DarkTheme, LightTheme } from '@styles/theme/theme';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    mainContainer: {
      backgroundColor: theme.colors.findContactBackground,
      flex: Spacing.xSmall1,
    },
    container: {
      flex: Spacing.xSmall1,
      paddingHorizontal: Spacing.large2,
    },
    semiContainer: {
      justifyContent: Alignment.flex_end,
      flex: Spacing.xSmall1,
    },
    skipButton: {
      height: Spacing.large3,
      width: Spacing.xxxxLarge1,
      alignItems: Alignment.center,
      justifyContent: Alignment.center,
      alignSelf: Alignment.flex_end,
      marginTop: Spacing.small3,
    },
    skipHeader: {
      color: Color.aquaMarine1,
      fontSize: FontSizes.fontSmall4,
      fontFamily: Fonts.sfProRegular,
    },
    titleText: {
      color: theme.colors.text,
      fontSize: FontSizes.fontLarge2,
      fontFamily: Fonts.workSansMedium,
      textAlign: Alignment.center,
      alignSelf: Alignment.center,
      width: Height.height300,
      lineHeight: Spacing.xxLarge3,
      marginTop: Spacing.medium4,
    },
    semiTitleText: {
      color: theme.colors.text,
      fontSize: FontSizes.fontMedium1,
      fontFamily: Fonts.sfProRegular,
      textAlign: Alignment.center,
      alignSelf: Alignment.center,
      lineHeight: Spacing.large3,
      marginTop: Spacing.medium4,
      paddingHorizontal: Spacing.xxLarge1,
    },
    descriptionText: {
      color: Color.aquaMarine1,
      fontSize: FontSizes.fontSmall2,
      fontFamily: Fonts.sfProRegular,
      textAlign: Alignment.center,
      alignSelf: Alignment.center,
      lineHeight: Spacing.large3,
      marginTop: Spacing.medium4,
      paddingHorizontal: Spacing.xxLarge1,
    },
    buttonContainer: {
      marginBottom: Spacing.large2,
    },
  });
