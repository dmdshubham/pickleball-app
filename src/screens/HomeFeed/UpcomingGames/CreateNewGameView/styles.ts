import {
  Alignment,
  BorderRadius,
  BorderWidth,
  Color,
  FlexDirection,
  Fonts,
  FontSizes,
  Height,
  Spacing,
} from '@constants/common';
import { StyleSheet } from 'react-native';
import { LightTheme, DarkTheme } from '@styles/theme/theme';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
StyleSheet.create({
  container: {
    flexDirection: FlexDirection.row,
    padding: Spacing.medium2,
    alignItems: Alignment.center,
    gap: Spacing.medium4,
    alignSelf: Alignment.stretch,
    borderRadius: BorderRadius.medium2,
    borderWidth: BorderWidth.small1,
    borderColor: Color.textLight,
    backgroundColor: theme.colors.background,
    marginHorizontal: Spacing.medium4,
    marginVertical:Spacing.medium4,
  },
  textContainer: {
    flex: 1,
    paddingRight: Spacing.medium2,
  },
  title: {
    color: theme.colors.title,
    fontFamily: Fonts.workSansSemiBold,
    fontSize: FontSizes.fontMedium3,
    lineHeight: Height.height24,
  },
  subtitle: {
    color: theme.colors.subTitle,
    fontFamily: Fonts.interRegular,
    fontSize: FontSizes.fontSmall4,
    lineHeight: Height.height20,
    marginTop: Spacing.small2,
  },
  iconContainer: {
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
  },
});
