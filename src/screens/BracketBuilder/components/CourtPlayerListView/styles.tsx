import { StyleSheet } from 'react-native';
import {
  Alignment,
  BorderRadius,
  BorderWidth,
  FlexDirection,
  Fonts,
  FontSizes,
  Spacing,
} from '@constants/common';
import { DarkTheme, LightTheme } from '@styles/theme/theme';

export const createCourtPlayerListStyles = (
  theme: typeof LightTheme | typeof DarkTheme,
) =>
  StyleSheet.create({
    playerNumText: {
      fontSize: FontSizes.fontSmall4,
      fontFamily: Fonts.workSansMedium,
      marginLeft: Spacing.small4,
      lineHeight: Spacing.large2,
      width: Spacing.spacing185
    },
    optOutText: {
      color: theme.colors.primary,
      fontSize: FontSizes.fontSmall4,
      fontFamily: Fonts.workSansMedium,
    },
    profileImageView: {
      height: Spacing.xLarge1,
      width: Spacing.xLarge1,
      borderRadius: BorderRadius.large50,
      borderWidth: BorderWidth.extraSmall1,
      borderColor: theme.colors.borderWhite,
      marginLeft: Spacing.small5,
    },
    playerNameContainer: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
    },
    playerContainer: {
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_between,
      alignItems: Alignment.center,
      paddingVertical: Spacing.medium3,
      paddingRight: Spacing.medium3,
      borderRadius: BorderRadius.medium1,
      marginBottom: Spacing.medium1,
      borderWidth: BorderWidth.small1,
      borderColor: theme.colors.borderLine,
    },
    dragIconView: {
      width: Spacing.xLarge1,
      alignItems: Alignment.center,
      justifyContent: Alignment.center,
    },
    playerCount: {
      fontSize: FontSizes.fontMedium1,
      fontFamily: Fonts.workSansMedium,
      width: Spacing.large2,
      textAlign: Alignment.center
    },
    rowFlex: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center
    }
  });
