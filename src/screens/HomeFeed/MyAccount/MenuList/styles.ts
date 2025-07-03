import {
  Alignment,
  BorderWidth,
  Color,
  FlexDirection,
  Fonts,
  FontSizes,
  Height,
  Spacing,
} from '@constants/common';
import { DarkTheme, LightTheme } from '@styles/theme/theme';
import { StyleSheet } from 'react-native';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
StyleSheet.create({
    textStyle: {
      fontSize: FontSizes.fontMedium1,
      lineHeight: Spacing.large3,
      fontFamily: Fonts.workSansMedium,
    },
    menuStyle: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      height: Height.height56,
      borderBottomWidth: BorderWidth.small1,
      borderColor: Color.textLight,
    },
    marginLeft8: { marginRight: Spacing.small4 },
    chevronIcon : { marginLeft: 'auto' }
  });
