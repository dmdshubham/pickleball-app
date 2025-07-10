import {
  BorderRadius,
  BorderWidth,
  Fonts,
  FontSizes,
  Spacing,
} from '@constants/common';
import { DarkTheme, LightTheme } from '@styles/theme/theme';
import { StyleSheet } from 'react-native';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    infoContainer: {
      paddingTop: Spacing.large3,
      backgroundColor: theme.colors.safeAreaViewBackground,
    },
    groupImage: {
      width: Spacing.xxxxLarge3,
      height: Spacing.xxxxLarge3,
      borderRadius: BorderRadius.large50,
      marginBottom: Spacing.large3,
      borderWidth: BorderWidth.extraSmall1,
      borderColor: theme.colors.primary,
    },
    groupName: {
      fontSize: FontSizes.fontMedium3,
      fontFamily: Fonts.workSansSemiBold,
      marginBottom: Spacing.small2,
    },
    organizerName: {
      fontSize: FontSizes.fontSmall4,
      fontFamily: Fonts.interRegular,
      marginTop: Spacing.small5,
    },
  });
