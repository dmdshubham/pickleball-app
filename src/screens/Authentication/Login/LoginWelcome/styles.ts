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
      top: Percentages.percent10,
      justifyContent: Alignment.center,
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
      justifyContent: Alignment.space_between,
    },
    spacing16: {
      marginRight: Spacing.medium4,
    },
    spacingBtns: {
      marginTop: Spacing.medium4,
      marginBottom: Spacing.xxSmall,
    },
    footerText: {
      fontFamily: Fonts.interRegular,
      fontSize: FontSizes.fontSmall4,
      color: theme?.dark ? theme.colors.text : Color.white,
    },
    hightlightedText: {
      color: theme?.dark ? theme.colors.linkColor : Color.white,
      fontFamily: Fonts.interRegular,
      fontSize: FontSizes.fontSmall4,
      textDecorationLine: 'underline',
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
