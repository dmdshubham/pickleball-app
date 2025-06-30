import {
  Alignment,
  BorderRadius,
  Color,
  Flex,
  FlexDirection,
  FontWeight,
  Height,
  Percentages,
  Position,
  Spacing,
  Width,
} from '@constants/common';
import globalStyles from '@styles/globalStyles';
import { DarkTheme, LightTheme } from '@styles/theme/theme';
import { rh, rw } from '@utils/commonUtils';
import { StyleSheet } from 'react-native';

export const createAbsoluteOptionStyles = (
  theme: typeof LightTheme | typeof DarkTheme,
) =>
  StyleSheet.create({
    absoluteOptionContainer: {
      backgroundColor: theme.colors.cardBackground,
      borderRadius: BorderRadius.small4,
      paddingVertical: rw(Spacing.small2),
      position: Position.absolute,
      right: rw(Spacing.small3),
      ...globalStyles.shadow,
      top: rh(Spacing.medium2),
      width: rw(Width.width180),
    },
    optionsButtonStyle: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      justifyContent: Alignment.space_between,
      height: rw(Height.height33),
      paddingHorizontal: rw(Spacing.medium4),
    },
    absoluteOptionsTitle: {
      fontWeight: FontWeight.medium,
    },
    itemLineSeparator: {
      height: Height.height1,
      width: Percentages.hundred,
      backgroundColor: Color.dimGray,
    },
    absoluteIconWrapper: {
      flex: Flex.flexPoint2,
      alignItems: Alignment.flex_end,
    },
  });
