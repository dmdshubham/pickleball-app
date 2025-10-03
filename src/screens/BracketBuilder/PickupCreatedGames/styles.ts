import {
  Alignment,
  BorderWidth,
  Color,
  Flex,
  FontWeight,
  Position,
  Spacing,
} from '@constants/common';
import { DarkTheme, LightTheme } from '@styles/theme/theme';
import { StyleSheet } from 'react-native';

export const createPickupGameStyles = (
  theme: typeof LightTheme | typeof DarkTheme,
) =>
  StyleSheet.create({
    safeArea: {
      paddingTop: Spacing.xxSmall,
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
      marginTop: Spacing.large3,
    },
    bottomBtnContainer: {
      position: Position.relative,
      alignSelf: Alignment.center,
      backgroundColor: Color.transparent,
      paddingTop: Spacing.xxSmall,
    },
    topHeaderContainer: {
      paddingHorizontal: Spacing.medium4,
    },
    headerStyle: {
      marginBottom: Spacing.large3,
      paddingHorizontal: Spacing.medium4,
    },
    parentContainer: {
      backgroundColor: theme.colors.background,
      flex: Flex.flex1,
    },
    myGameContainer: {
      flex: Spacing.xSmall1,
      paddingHorizontal: Spacing.medium4,
    },
    leaderBoardContainer: {
      paddingHorizontal: Spacing.xxSmall,
    },
    headerContainerStyle: {
      paddingHorizontal: Spacing.medium4,
    },
    tabContainer: {
      borderBottomWidth: BorderWidth.small1,
      paddingBottom: Spacing.medium4,
      borderColor: theme.colors.borderLine,
    },
    editIconStyles: {
      marginLeft: Spacing.medium1,
    },
  });
