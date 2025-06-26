import { StyleSheet } from 'react-native';
import {
  Spacing,
  Fonts,
  FontSizes,
  FlexDirection,
  Alignment,
  Height,
  Flex,
} from '@constants/common';
import { LightTheme, DarkTheme } from '@styles/theme/theme';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    overlay: {
      flex: Spacing.xSmall1,
      justifyContent: Alignment.flex_end,
      paddingTop: Spacing.xxLarge3,
      alignItems: Alignment.center,
    },
    container: {
      flex: Flex.flex1,
      alignSelf: Alignment.center,
      justifyContent: Alignment.center,
      padding: Spacing.large3,
    },
    subContainer: {
      backgroundColor: theme.colors.background,
      padding: Spacing.large3,
      borderRadius: Spacing.medium4,
    },
    heading: {
      fontSize: FontSizes.fontMedium3,
      lineHeight: Spacing.large3,
      fontFamily: Fonts.workSansSemiBold,
      marginLeft: Spacing.small2,
    },
    buttonsView: {
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_between,
    },
    subHeading: {
      fontFamily: Fonts.interRegular,
      fontSize: FontSizes.fontMedium1,
      lineHeight: Height.height24,
      color: theme.colors.text,
    },
    btnStyle: {
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontMedium1,
      lineHeight: Height.height24,
    },
  });
