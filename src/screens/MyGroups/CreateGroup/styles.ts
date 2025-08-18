import {
  Alignment,
  Dimension,
  FlexDirection,
  Fonts,
  FontSizes,
  Height,
  Percentages,
  Position,
  Spacing,
} from '@constants/common';
import { LightTheme, DarkTheme } from '@styles/theme/theme';
import { StyleSheet } from 'react-native';

const HeightWidth = {
  profilePic: 156,
  editIcon: 32,
};

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    container: { backgroundColor: theme.colors.background },
    subView: {
      padding: Spacing.medium4,
      backgroundColor: theme.colors.safeAreaViewBackground,
    },
    profileView: {
      height: HeightWidth.profilePic,
      width: HeightWidth.profilePic,
      borderRadius: HeightWidth.profilePic / 2,
      backgroundColor: theme.colors.profilePic,
    },
    profileEdit: {
      bottom: Percentages.percent20,
      left: Percentages.percent60,
      justifyContent: Alignment.center,
      alignItems: Alignment.center,
      backgroundColor: theme.colors.primary,
      width: HeightWidth.editIcon,
      height: HeightWidth.editIcon,
      borderRadius: HeightWidth.editIcon / 2,
    },
    imageStyle: {
      height: HeightWidth.profilePic,
      width: HeightWidth.profilePic,
      borderRadius: HeightWidth.profilePic / 2,
    },
    saveStyle: {
      position: Position.absolute,
      bottom: Dimension.xxSmall3,
      width: Percentages.percent90,
      alignSelf: Alignment.center,
    },
    headerStyle: {
      fontFamily: Fonts.workSansSemiBold,
      fontSize: FontSizes.fontMedium3,
      lineHeight: Height.height24,
      color: theme.colors.text,
    },
    textStyle: {
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontMedium1,
      lineHeight: Height.height24,
      color: theme.colors.text,
      marginTop: Spacing.xLarge3,
    },
    headerTitle: {
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontMedium1,
      color: theme.colors.text,
    },
    headerContainer: {
      backgroundColor: theme.colors.headerBackground,
    },
    buttonContainer: {
      backgroundColor: theme.colors.background,
      position: Position.relative,
      justifyContent: Alignment.space_between,
      padding: Spacing.medium4,
      alignSelf: Alignment.stretch,
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
    },
    cancelButtonContainer: {
      backgroundColor: theme.colors.background,
      width: Percentages.percent48,
    },
    acceptButtonContainer: {
      backgroundColor: theme.colors.primary,
      width: Percentages.percent48,
    },
    cancelText: { color: theme.colors.background },
    acceptText: { color: theme.colors.text },
  });
