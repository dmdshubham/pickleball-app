import {
  Alignment,
  BorderRadius,
  BorderWidth,
  Color,
  FlexDirection,
  Fonts,
  FontSizes,
  Height,
  Percentages,
  Position,
  ResizeMode,
  Spacing,
  Width,
} from '@constants/common';
import { StyleSheet } from 'react-native';
import { LightTheme, DarkTheme } from '@styles/theme/theme';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
StyleSheet.create({
  container: {
    flexDirection: FlexDirection.row,
    padding: Spacing.medium2,
    alignItems: Alignment.center,
    borderRadius: BorderRadius.medium2,
    borderWidth: BorderWidth.small1,
    backgroundColor: theme.colors.primary,
    marginHorizontal: Spacing.medium4,
    borderColor: Color.textLight,

  },
  textContainer: {
    flex: 1,
  },
  title: {
    color: theme.colors.textInActive,
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontMedium1,
    lineHeight: Height.height24,
  },
  subtitle: {
    color: theme.colors.textInActive,
    fontFamily: Fonts.interRegular,
    fontSize: FontSizes.fontSmall4,
    lineHeight: Height.height20,
    marginTop: Spacing.small2,
  },
  iconContainer: {
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
  },
  imageBackground: {
    position: Position.absolute,
    right: 0,
    top: 0,
    bottom: 0,
    width: Percentages.percent50,
    marginLeft: Percentages.percent55
  },
  contentRow: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    justifyContent: Alignment.space_between,
  },
  imageIcon: {
  width: 58,
  height: 58,
  resizeMode: ResizeMode.contain,
  marginRight: Spacing.small4,
},
});
