import {
  Alignment,
  BorderRadius,
  Color,
  Flex,
  FlexDirection,
  Fonts,
  FontSizes,
  FontWeight,
  Height,
  Percentages,
  Position,
  Radius,
  Spacing,
} from '@constants/common';
import { DarkTheme, LightTheme } from '@styles/theme/theme';
import { rw } from '@utils/commonUtils';
import { StyleSheet } from 'react-native';

export const createGameCreatedStyles = (
  theme: typeof LightTheme | typeof DarkTheme,
) =>
  StyleSheet.create({
    safeArea: {
      backgroundColor: theme.colors.background,
    },
    container: {
      paddingTop: Spacing.medium1,
      flex: Flex.flex1,
    },
    buttonContainer: {
      marginTop: Spacing.large3,
      marginBottom: Spacing.medium4,
    },
    buttonTitleStyle: {
      paddingRight: Spacing.medium1,
      fontWeight: FontWeight.medium,
    },
    playerList: {
      gap: Spacing.medium4,
      paddingBottom: Spacing.medium1,
      marginTop: Spacing.medium2,
    },
    bottomBtnContainer: {
      position: Position.relative,
      alignSelf: Alignment.center,
      backgroundColor: Color.transparent,
      marginTop: Spacing.medium1,
    },
    emptyFriendsIcon: {
      marginVertical: rw(Spacing.large3),
    },
    wrapper: {
      backgroundColor: Color.greyDark,
      borderRadius: Radius.radius20,
      padding: Spacing.medium4,
    },
    contentTextStyle: {
      fontSize: FontSizes.fontMedium5,
      fontFamily: Fonts.workSansMedium,
      lineHeight: Spacing.xLarge2,
      textAlign: Alignment.center,
    },
    alertBoxContainer: {
      width: Percentages.percent85,
    },
    alertModalButtonWrapper: {
      flexDirection: FlexDirection.rowReverse,
      marginTop: Spacing.large3,
    },
    deleteModalTextStyle: {
      fontSize: FontSizes.fontMedium3,
      fontFamily: Fonts.workSansSemiBold,
      lineHeight: Spacing.large3,
    },
    deleteInviteModalButtonWrapper: {
      flexDirection: FlexDirection.row,
    },
    areYouSureText: {
      textAlign: Alignment.center,
    },
    playerNameTextStyle: {
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontMedium1,
      lineHeight: Spacing.large3,
    },
    playerContainerStyle: {
      marginBottom: Spacing.medium1,
    },
    playerRatingContainer: {
      position: Position.relative,
      bottom: Height.height5,
      right: Spacing.xxSmall,
    },
    nameRatingContainer: {
      alignItems: Alignment.center,
    },
    descriptionText: {
      padding: Spacing.medium4,
      borderRadius: BorderRadius.medium4,
    },
    itemSeparatorStyle: {
      height: Spacing.xSmall1,
      width: Percentages.percent85,
      backgroundColor: Color.textLight,
      alignSelf: Alignment.flex_end,
    },
  });
