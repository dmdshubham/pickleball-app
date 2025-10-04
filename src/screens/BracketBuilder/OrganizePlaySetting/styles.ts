import { StyleSheet } from 'react-native';
import {
  Color,
  Spacing,
  Alignment,
  FontSizes,
  Fonts,
  FlexDirection,
  windowWidth,
  BorderWidth,
  BorderRadius,
  Flex,
} from '@constants/common';
import { rh, rw } from '@utils/commonUtils';
import { DarkTheme, LightTheme } from '@styles/theme/theme';

export const createStyle = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    safeArea: {
      backgroundColor: theme.colors.background,
      flex: Spacing.xSmall1,
    },
    container: {
      flex: Spacing.xSmall1,
      paddingHorizontal: rw(Spacing.large3),
      marginTop: rh(Spacing.small2),
    },
    setLoc: {
      color: theme.colors.text,
      marginBottom: Spacing.large2,
      marginTop: Spacing.large3,
    },
    footerBg: {
      height: Spacing.xxxxLarge3,
    },
    footerStyle: {
      backgroundColor: Color.transparent,
    },
    label: {
      color: theme.colors.text,
      fontSize: FontSizes.fontMedium1,
      fontFamily: Fonts.workSansMedium,
    },
    inputLabel: {
      color: theme.colors.text,
      fontSize: FontSizes.fontMedium1,
      fontFamily: Fonts.workSansMedium,
      marginBottom: Spacing.medium1,
      marginTop: Spacing.large1,
      flex: Flex.flex1,
    },
    toggleContainer: {
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_between,
      alignItems: Alignment.center,
      marginTop: Spacing.xLarge2,
    },
    normalText: {
      color: theme.colors.text,
      fontSize: FontSizes.fontSmall4,
      lineHeight: Spacing.large3,
      fontFamily: Fonts.workSansMedium,
      width: windowWidth * 0.7,
    },
    dropDownStyle: {
      height: Spacing.xxxLarge4,
      borderBottomColor: theme.colors.borderShadow,
      borderBottomWidth: BorderWidth.small1,
      borderWidth: BorderWidth.small1,
      borderColor: theme.colors.borderShadow,
      paddingHorizontal: Spacing.large2,
      borderRadius: BorderRadius.medium2,
    },
    placeholderStyle: {
      fontSize: FontSizes.fontMedium1,
      fontFamily: Fonts.interRegular,
    },
    rowFlexSpace: {
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_between,
      alignItems: Alignment.center,
    },
    marginLMedium3: {
      marginLeft: Spacing.medium3,
    },
    paddingBottomXxxxLarge2: {
      paddingBottom: Spacing.xxxxLarge2,
    },
  });
