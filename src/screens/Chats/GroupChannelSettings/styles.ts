import { Color, Dimension, Fonts, FontSizes, Spacing } from '@constants/common';
import { DarkTheme, LightTheme } from '@styles/theme/theme';
import { StyleSheet } from 'react-native';

export const HeightWidth = {
  profilePic: Spacing.spacing216,
};

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    safeAreaStyle: {
      flex: Dimension.xxxxSmall2,
      backgroundColor: theme.colors.safeAreaViewBackground,
    },
    title: {
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontMedium3,
    },
    editText: {
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontMedium1,
      color: Color.arcticLime,
    },
    backgroundColorJetBlack: {
      backgroundColor: theme.colors.safeAreaViewBackground,
    },
  });
