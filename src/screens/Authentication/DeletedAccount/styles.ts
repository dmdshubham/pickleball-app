import {
  Alignment,
  Color,
  Flex,
  Fonts,
  FontSizes,
  Height,
  Spacing,
} from '@constants/common';
import { DarkTheme, LightTheme } from '@styles/theme/theme';
import { StyleSheet } from 'react-native';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: Alignment.center,
      alignItems: Alignment.center,
      paddingHorizontal: 32,
    },
    heading: {
      fontFamily: Fonts.workSansSemiBold,
      fontSize: FontSizes.fontMedium3,
      lineHeight: Height.height24,
      textAlign: Alignment.center,
      marginBottom: Spacing.medium4,
      color: theme.colors.contactListText,
    },
    message: {
      fontFamily: Fonts.interRegular,
      fontSize: FontSizes.fontSmall4,
      lineHeight: Height.height20,
      marginBottom: Spacing.medium4,
      color: Color.lightBlack,
    },
    footerTxt: {
      color: theme.colors.primary,
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontMedium1,
      lineHeight: Height.height24,
    },
  });
