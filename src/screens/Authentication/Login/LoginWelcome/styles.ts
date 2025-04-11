import { StyleSheet } from 'react-native';
import {
  Spacing,
  Alignment,
  Fonts,
  FontSizes,
  Color,
  FlexDirection,
  Percentages,
  Dimension,
} from '../../../../constants/common';
import { DarkTheme, LightTheme } from '@styles/theme/theme';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    container: {
      flex: Dimension.xxxxSmall2,
      padding: Spacing.large3,
      justifyContent: Alignment.flex_end,
      alignItems: Alignment.center,
    },
    footer: {
      marginTop: Spacing.large3,
      alignItems: Alignment.center,
    },
    spaceStyle: {
      marginTop: Spacing.medium4,
      marginBottom: Spacing.xxSmall,
    },
    btnLogin: {
      flexDirection: FlexDirection.row,
      justifyContent:Alignment.space_between,
    },
    spacing16: {
      marginRight: Spacing.medium4,
    },
    spacingBtns: {
      marginTop: Spacing.medium4,
      marginBottom: Spacing.xxSmall,
    },
    footerText: {
      fontFamily: Fonts.sfProRegular,
      fontSize: FontSizes.fontSmall2,
      color: theme.colors.text,
    },
    hightlightedText: {
      color: theme.colors.linkColor,
      fontSize: FontSizes.fontSmall2,
      fontFamily: Fonts.sfProRegular,
    },
    alignSelf: {
      alignSelf: Alignment.center,
    },
    pickleballGo: {
      alignSelf: Alignment.center,
      width: Percentages.percent95,
      marginVertical: Spacing.small4,
    },
    paddingHorizontal5: { textAlign: Alignment.center },
    LoginButtonIconStyle: { marginLeft: 10 },
  });
