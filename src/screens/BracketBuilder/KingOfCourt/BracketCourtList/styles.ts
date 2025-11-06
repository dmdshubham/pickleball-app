import { StyleSheet } from 'react-native';
import {
  Alignment,
  BorderRadius,
  BorderWidth,
  Color,
  Dimension,
  FlexDirection,
  Fonts,
  FontSizes,
  Percentages,
  Spacing,
} from '@constants/common';
import { rh, rw } from '@utils/commonUtils';
import { DarkTheme, LightTheme } from '@styles/theme/theme';

export const createBracketCourtStyles = (
  theme: typeof LightTheme | typeof DarkTheme,
) =>
  StyleSheet.create({
    safeArea: {
      paddingTop: Spacing.xxSmall,
    },
    container: {
      flex: Spacing.xSmall1,
      paddingTop: rh(Spacing.small2),
      backgroundColor: theme.colors.background,
    },
    toggleContainer: {
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_between,
      alignItems: Alignment.center,
      marginVertical: Spacing.small2,
    },
    marginTopMedium2: {
      marginTop: Spacing.medium2,
    },
    normalText: {
      fontSize: FontSizes.fontMedium1,
      lineHeight: Spacing.medium3,
      fontFamily: Fonts.workSansMedium,
    },
    lockOptView: {
      backgroundColor: theme.colors.textBackground,
      paddingHorizontal: Spacing.large2,
      paddingVertical: Spacing.large1,
      borderRadius: Spacing.medium4,
      marginTop: Spacing.large2,
    },
    lockOptText: {
      color: Color.lightWhite,
      fontSize: FontSizes.fontMedium1,
      lineHeight: Spacing.large1,
      fontFamily: Fonts.sfProRegular,
    },
    courtNumberText: {
      fontSize: FontSizes.fontMedium1,
      fontFamily: Fonts.interRegular,
      lineHeight: Spacing.large3,
    },
    courtNameText: {
      fontSize: FontSizes.fontMedium3,
      fontFamily: Fonts.workSansSemiBold,
      marginTop: Spacing.medium2,
      marginBottom: Spacing.medium3,
    },
    playerSelectionButonView: {
      borderWidth: BorderWidth.small1,
      borderColor: theme.colors.primary,
      borderRadius: BorderRadius.large4,
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      justifyContent: Alignment.center,
      width: Dimension.dimension200,
      paddingVertical: Spacing.small2,
    },
    bestOfPickerButton: {
      borderWidth: BorderWidth.small1,
      borderColor: theme.colors.primary,
      borderRadius: BorderRadius.medium4,
      height: null,
      paddingHorizontal: rw(Spacing.large2),
      paddingVertical: rw(Spacing.small2),
      marginVertical: rw(Spacing.small1),
      width: Percentages.percent60,
      alignSelf: Alignment.center,
      borderBottomColor: theme.colors.primary,
    },
    poolPlayerSelectionButonView: {
      alignSelf: Alignment.flex_end,
      marginBottom: Spacing.medium3,
    },
    marginTopMedium4: {
      marginTop: Spacing.medium4,
    },
    marginLeftMedium: {
      marginLeft: Spacing.medium2,
    },
    playerSelectionRowView: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      justifyContent: Alignment.space_between,
      marginTop: Spacing.medium3,
    },
    rowSpaceBetween: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      justifyContent: Alignment.space_between,
    },
    buttonContainer: {
      marginBottom: Spacing.large2,
      marginTop: Spacing.medium1,
    },
    totalPlayersText: {
      color: Color.white,
      fontSize: FontSizes.fontSmall2,
      fontFamily: Fonts.workSansMedium,
      marginTop: Spacing.medium2,
      marginBottom: Spacing.medium3,
    },
    borderView: {
      height: Spacing.xSmall1,
      backgroundColor: theme.colors.borderLine,
      marginBottom: Spacing.medium1,
    },
    scoreFormatLabel: {
      alignSelf: Alignment.flex_end,
      marginBottom: Spacing.large2,
    },
    poolSizeTextMargin: {
      marginBottom: Spacing.medium4,
      marginTop: Spacing.small4,
    },
    indicatorBackground: {
      backgroundColor: theme.colors.background,
    },
    contentTextStyle: {
      fontSize: FontSizes.fontMedium3,
      fontFamily: Fonts.workSansSemiBold,
      lineHeight: FontSizes.fontMedium3,
      marginBottom: Spacing.small5,
    },
  });
