import {
  Alignment,
  Color,
  Flex,
  FlexDirection,
  Fonts,
  FontSizes,
  Percentages,
  Spacing,
  Width,
} from '@constants/common';
import { StyleSheet } from 'react-native';
import { LightTheme, DarkTheme } from '@styles/theme/theme';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
  mainContainer: { flex: Flex.flex1, backgroundColor: theme.colors.background },
  container: {
    flexDirection: FlexDirection.row,
    justifyContent: Alignment.space_between,
    alignItems: Alignment.center,
    marginTop: Spacing.large2,
  },
  toggleTxt: {
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontMedium1,
    color: theme.colors.text,
  },
  msg: {
    marginTop: Spacing.medium2,
    fontFamily: Fonts.interRegular,
    fontSize: FontSizes.fontSmall4,
    lineHeight: Spacing.large2,
    color: theme.colors.text,
  },
  ghostModeOnmsg: {
    marginTop: Spacing.large1,
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontMedium1,
    lineHeight: Spacing.large3,
    color: theme.colors.text,
  },
  linkView: {
    flexDirection: FlexDirection.row,
    height: Spacing.xxxLarge3,
    borderColor: Color.shadowGray,
    borderWidth: Width.width1,
    borderRadius: Spacing.medium2,
    alignItems: Alignment.center,
    paddingHorizontal: Spacing.medium2,
    paddingVertical: Spacing.medium1,
    justifyContent: Alignment.space_between,
    marginTop: Spacing.medium4,
  },
  link: {
    fontFamily: Fonts.interRegular,
    fontSize: FontSizes.fontMedium1,
    lineHeight: Spacing.large2,
    color: theme.colors.text,
    width: Percentages.percent70,
  },
  copyTxt: {
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontSmall4,
    lineHeight: Spacing.large2,
    color: theme.colors.textInActive,
  },
  copyTxtView: {
    width: Spacing.spacing77,
    height: Spacing.xLarge1,
    backgroundColor: theme.colors.primary,
    borderRadius: Spacing.large3,
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
  },
  subView: {
    paddingHorizontal: Spacing.medium4,
    backgroundColor: theme.colors.background,
    flex: Flex.flex1,
  },
});
