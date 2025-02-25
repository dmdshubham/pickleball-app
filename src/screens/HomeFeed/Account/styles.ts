import {
  Alignment,
  Color,
  Dimension,
  FlexDirection,
  Fonts,
  FontSizes,
  Percentages,
  Position,
  Spacing,
} from '@constants/common';
import { DarkTheme } from '@react-navigation/native';
import { LightTheme } from '@styles/theme/theme';
import { StyleSheet } from 'react-native';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
StyleSheet.create({
  container: {
    marginHorizontal: Spacing.medium4,
    justifyContent: Alignment.space_between,
    flexDirection: FlexDirection.row,
    paddingVertical: Spacing.medium4,
    borderBottomWidth: 1,
    borderColor: Color.dimGray,
  },
  subContainer: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
  },
  marginLeft16: { marginLeft: Spacing.medium4 },
  button: {
    position: Position.absolute,
    bottom: Spacing.large2,
    width: Percentages.percent90,
    alignSelf: Alignment.center,
  },
  viewContainer: { height: Percentages.hundred },
  subView: {
    flexGrow: Spacing.xSmall1,
    padding: Spacing.large3,
  },
  passwordInput: {
    width: Percentages.percent90,
    flex: Spacing.xxSmall,
    borderBottomWidth: Spacing.xxSmall,
    fontSize: FontSizes.fontMedium5,
    fontFamily: Fonts.workSansMedium,
  },
  inputContainer: {
    borderBottomWidth: Dimension.xxxxSmall2,
    borderBottomColor: Color.dimGray,
    marginTop: Spacing.small3,
  },
});
