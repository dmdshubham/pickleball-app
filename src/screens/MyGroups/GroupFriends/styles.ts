import {
  Alignment,
  Color,
  Dimension,
  Flex,
  FlexDirection,
  Fonts,
  FontSizes,
  Height,
  Percentages,
  Position,
  Spacing,
} from '@constants/common';
import { DarkTheme, LightTheme } from '@styles/theme/theme';
import { StyleSheet } from 'react-native';

const HeightWidth = {
  profilePic: 156,
  editIcon: 32,
};

export const createStyles1 = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    container: { backgroundColor: theme.colors.safeAreaViewBackground },
    subView: {
      flexGrow: Spacing.xSmall1,
      padding: Spacing.medium4,
      backgroundColor: theme.colors.safeAreaViewBackground,
    },
    profileView: {
      height: HeightWidth.profilePic,
      width: HeightWidth.profilePic,
      borderRadius: HeightWidth.profilePic / 2,
      backgroundColor: Color.white,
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
      color: Color.white,
    },
    textStyle: {
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontMedium1,
      lineHeight: Height.height24,
      color: Color.white,
      marginTop: Spacing.xLarge3,
    },
    userItem: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      paddingHorizontal: Spacing.medium4,
      backgroundColor: theme.colors.safeAreaViewBackground,
      paddingBottom: Spacing.medium2,
    },
    borderLine: {
      flex: Flex.flex1,
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_between,
    },
    name: {
      color: Color.white,
      fontSize: Spacing.medium4,
      fontFamily: Fonts.workSansMedium,
      lineHeight: Spacing.large3,
    },
    searchContainer: {
      padding: Spacing.medium4,
      paddingBottom: Spacing.xxSmall,
      backgroundColor: theme.colors.safeAreaViewBackground,
      paddingTop: Spacing.small4,
    },
  });
