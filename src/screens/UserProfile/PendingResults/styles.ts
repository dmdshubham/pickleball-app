import { StyleSheet } from 'react-native';
import {
  Alignment,
  Flex,
  FlexDirection,
  Fonts,
  FontSizes,
  Height,
  Spacing,
} from '@constants/common';
import { DarkTheme, LightTheme } from '@styles/theme/theme';

export const createStyles = (theme: typeof DarkTheme | typeof LightTheme) =>
  StyleSheet.create({
    safeAreaStyle: {
      backgroundColor: theme.colors.background,
      flexGrow: Flex.flex1,
    },
    contentStyle: {
      fontFamily: Fonts.workSansSemiBold,
      fontSize: FontSizes.fontMedium3,
      lineHeight: Height.height24,
      color: theme.colors.text,
    },
    headText: {
      fontFamily: Fonts.workSansSemiBold,
      fontSize: FontSizes.fontMedium3,
    },
    descText: {
      fontFamily: Fonts.interRegular,
      fontSize: FontSizes.fontMedium1,
      color: theme.colors.text,
      lineHeight: Height.height24,
      marginTop: Spacing.medium1,
    },
    marginTopL2: {
      marginTop: Spacing.large2,
    },
    listContainer: {
      flex: Spacing.xSmall1,
      paddingHorizontal: Spacing.large2,
      paddingTop: Spacing.large2,
      backgroundColor: theme.colors.safeAreaViewBackground,
    },
    rowFlexSpace: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      justifyContent: Alignment.space_between,
    },
  });
