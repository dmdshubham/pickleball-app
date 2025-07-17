import {
  Alignment,
  BorderRadius,
  Dimension,
  FlexDirection,
  Height,
  Percentages,
  Spacing,
  Thickness,
} from '@constants/common';
import { DarkTheme } from '@react-navigation/native';
import { LightTheme } from '@styles/theme/theme';
import { rw } from '@utils/commonUtils';
import { StyleSheet } from 'react-native';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    friendsContainer: {
      paddingHorizontal: Spacing.medium4,
      flex: Dimension.xxxxSmall2,
    },
    buttonContainer: {
      paddingTop: Spacing.medium3,
    },
    userContainer: {
      borderTopColor: theme.colors.border,
      borderTopWidth: Thickness.small1,
      paddingLeft: Spacing.medium4,
    },
    container: {
      paddingVertical: Spacing.medium4,
      flexDirection: FlexDirection.row,
      borderRadius: BorderRadius.medium4,
      justifyContent: Alignment.space_between,
      alignItems: Alignment.center,
    },
    groupContainer: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      width: Percentages.percent75,
    },
    groupName: {
      marginLeft: Spacing.medium1,
    },
    playerList: {
      marginBottom: Spacing.medium4,
    },
    listEmptyContainer: {
      justifyContent: Alignment.center,
      padding: rw(Spacing.medium4),
      borderRadius: BorderRadius.medium4,
    },
    separator: {
      height: Height.height1,
      backgroundColor: theme.colors.deviderLine,
    },
    enableBtnContainer: {
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.center,
      width: Percentages.hundred,
      alignItems: Alignment.center,
    },
  });
