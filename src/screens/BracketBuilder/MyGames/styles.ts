import {
  Alignment,
  BorderWidth,
  Flex,
  FlexDirection,
  FontWeight,
  Spacing,
} from '@constants/common';
import { DarkTheme, LightTheme } from '@styles/theme/theme';
import { rh, rw } from '@utils/commonUtils';
import { StyleSheet } from 'react-native';

export const createMyGamesStyles = (
  theme: typeof LightTheme | typeof DarkTheme,
) =>
  StyleSheet.create({
    safeArea: {
      paddingTop: Spacing.xxSmall,
    },
    myGameContainer: {
      flex: Spacing.xSmall1,
    },
    flex1: {
      flex: Flex.flex1,
    },
    switchHeaderTab: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      paddingVertical: Spacing.small3,
      justifyContent: Alignment.space_around,
      marginBottom: rw(Spacing.medium1),
    },
    selectedTab: {
      borderBottomColor: theme.colors.deviderLine,
      borderBottomWidth: BorderWidth.extraSmall3,
    },
    noGamesText: {
      fontWeight: FontWeight.medium,
    },
    topButtonRowContainer: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      justifyContent: Alignment.space_between,
      marginBottom: rw(Spacing.large2),
      paddingHorizontal: Spacing.medium4,
    },
    pickDateButtonTextStyle: {
      marginLeft: rw(Spacing.medium1),
    },
    paddingBottomLarge2: {
      paddingBottom: rh(Spacing.xxxLarge4),
      paddingHorizontal: Spacing.medium4,
    },
    checkBox: {
      marginHorizontal: Spacing.medium4,
      marginBottom: Spacing.medium4,
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
    },
  });
