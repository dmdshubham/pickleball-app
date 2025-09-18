import {
  Alignment,
  BorderRadius,
  BorderWidth,
  Dimension,
  FlexDirection,
  Fonts,
  FontSizes,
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
      paddingRight: Spacing.medium4,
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
    inputContainer: {
      width: Percentages.percent80,
    },
    searchInput: {
      fontSize: FontSizes.fontMedium1,
      fontFamily: Fonts.interRegular,
      color: theme.colors.text,
    },
    searchContainer: {
      paddingHorizontal: Spacing.medium4,
      borderRadius: Spacing.medium2,
      marginHorizontal: Spacing.medium3,
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_between,
      borderWidth: BorderWidth.small1,
      borderColor: theme.colors.borderLine,
      height: Spacing.xxxLarge3,
      alignItems: Alignment.center,
      marginTop: Spacing.small3,
      marginBottom: Spacing.medium1,
    },
  });
