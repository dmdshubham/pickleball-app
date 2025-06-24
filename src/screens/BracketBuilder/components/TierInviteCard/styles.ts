import { StyleSheet } from 'react-native';
import { LightTheme, DarkTheme } from '@styles/theme/theme';
import {
  Alignment,
  BorderRadius,
  BorderWidth,
  Dimension,
  Flex,
  FlexDirection,
  Fonts,
  FontSizes,
  Height,
  Spacing,
} from '@constants/common';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    inviteCardContainer: {
      borderRadius: BorderRadius.medium4,
      borderWidth: BorderWidth.small1,
      borderColor: theme.colors.deviderLine,
      padding: Spacing.medium4,
      backgroundColor: theme.colors.cardBackground,
      marginTop: Spacing.medium4,
    },
    descriptionInviteCard: {
      marginTop: Spacing.small4,
    },
    buttonWrapper: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      justifyContent: Alignment.space_between,
      marginTop: Spacing.medium4,
    },
    buttonText: {
      color: theme.colors.buttonText,
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontSmall4,
      lineHeight: Spacing.large2,
    },
    buttonStyle: {
      height: Dimension.xSmall4,
    },
    buttonContainer: {
      marginTop: Spacing.medium4,
    },
    firstTextWrapper: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      marginTop: Spacing.small4,
    },
    firstTextStyle: {
      marginLeft: Spacing.small4,
    },
  });
