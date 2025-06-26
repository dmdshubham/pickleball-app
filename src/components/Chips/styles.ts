import { Alignment, BorderRadius, BorderWidth, Color, Elevation, Fonts, FontSizes, Height, Spacing } from '@constants/common';
import { DarkTheme } from '@react-navigation/native';
import { LightTheme } from '@styles/theme/theme';
import { StyleSheet } from 'react-native';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    container: {
      height: Height.height40,
    },
    listContent: {
      paddingHorizontal: Spacing.medium1,
      alignItems: Alignment.center,
    },
    card: {
      backgroundColor: Color.white,
      paddingVertical: Spacing.small4,
      paddingHorizontal: Spacing.medium4,
      marginRight: Spacing.medium1,
      height: Height.height40,
      alignItems:  Alignment.center,
      justifyContent:  Alignment.center,
      elevation: Elevation.elevation8,
      borderRadius: BorderRadius.small4,
      borderWidth: BorderWidth.small1,
      borderColor: Color.textLight,
      alignSelf: Alignment.stretch,
    },
    cardText: {
      fontSize: FontSizes.fontSmall4,
      fontFamily: Fonts.workSansMedium,
      textAlign:  Alignment.center,
    },
    activeTab: {
      backgroundColor: Color.purpleLight,
    },
  });
