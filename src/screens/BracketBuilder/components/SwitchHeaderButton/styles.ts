import {
  Alignment,
  BorderWidth,
  Color,
  FlexDirection,
  Fonts,
  FontSizes,
  Percentages,
  Spacing,
} from '@constants/common';
import { DarkTheme, LightTheme } from '@styles/theme/theme';
import { rw } from '@utils/commonUtils';
import { StyleSheet } from 'react-native';

export const createSwitchHeaderStyles = (
  theme: typeof LightTheme | typeof DarkTheme,
) =>
  StyleSheet.create({
    switchHeaderTab: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      paddingVertical: Spacing.small3,
      justifyContent: Alignment.space_around,
      marginBottom: rw(Spacing.medium1),
    },
    switchButtonTitle: {
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontMedium1,
    },
    switchButtonStyle: {
      paddingVertical: Spacing.small4,
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
    },
    tabSize: {
      width: Percentages.percent50,
      alignItems: Alignment.center,
      borderBottomWidth: BorderWidth.small1,
      borderBottomColor: theme.colors.deviderLine,
      paddingBottom: Spacing.small4,
    },
    selectedTab: {
      borderBottomColor: theme.colors.borderWhite,
      borderBottomWidth: BorderWidth.extraSmall3,
    },
    countText: {
      fontFamily: Fonts.interRegular,
      fontSize: FontSizes.fontSmall2,
    },
    countBackground: {
      borderRadius: rw(Spacing.large2) / Spacing.small1,
      height: rw(Spacing.large2),
      width: rw(Spacing.large2),
      backgroundColor: theme.colors.tabIconColor,
      marginLeft: rw(Spacing.medium1),
      justifyContent: Alignment.center,
      alignItems: Alignment.center,
    },
    transparent: {
      backgroundColor: Color.transparent,
    },
  });
