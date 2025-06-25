import {
  Color,
  Flex,
  Fonts,
  FontSizes,
  Height,
  Spacing,
} from '@constants/common';
import { DarkTheme, LightTheme } from '@styles/theme/theme';
import { StyleSheet } from 'react-native';

export const createStyle = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    safeAreaContainer: {
      backgroundColor: theme.colors.background,
    },
    headerTitleStyle: {
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontMedium1,
    },
    parentContainer: {
      backgroundColor: theme.colors.background,
      flex: Flex.flex1,
    },
    renderItemStyle: { paddingHorizontal: Spacing.medium4 },
    separatorHeight: {
      height: Height.height16,
    },
    formatsListStyle: {
      paddingVertical: Spacing.large3,
    },
  });
