import {
  Alignment,
  BorderRadius,
  BorderWidth,
  Color,
  Dimension,
  Flex,
  FlexDirection,
  Fonts,
  FontSizes,
  Height,
  Percentages,
  Position,
  POSITION,
  Spacing,
} from '@constants/common';
import { Overflow } from '@enums/ENUM';
import { LightTheme, DarkTheme } from '@styles/theme/theme';
import { StyleSheet } from 'react-native';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    innerContainer: { backgroundColor: theme.colors.safeAreaViewBackground },
    outerContainer: { backgroundColor: theme.colors.background },
    mainContainer: {
      marginHorizontal: Spacing.large3,
      marginVertical: Spacing.medium4,
    },
    container: {
      justifyContent: Alignment.space_between,
      flexDirection: FlexDirection.row,
      paddingVertical: Spacing.small4,
    },
    subContainer: {
      flexDirection: FlexDirection.row,
    },
    marginLeft16: { marginLeft: Spacing.medium4 },
    marginBottom24: { marginBottom: Spacing.large3 },
    listView: {
      borderBottomWidth: BorderWidth.small1,
      borderColor: theme.colors.tabUnselected,
      paddingBottom: Spacing.medium4,
    },
    saveStyle: {
      alignSelf: Alignment.center,
      position: Position.absolute,
      bottom: Spacing.xLarge1,
      right: Spacing.medium4,
      left: Spacing.medium4,
    },
    bottomLabel: {
      fontFamily: Fonts.interRegular,
      fontSize: FontSizes.fontSmall4,
      color: theme.colors.text,
      lineHeight: Height.height20,
      alignSelf: Alignment.center,
      marginBottom: Spacing.spacing100,
    },
    abuseTitle: {
      fontFamily: Fonts.workSansSemiBold,
      fontSize: FontSizes.fontMedium3,
      color: theme.colors.text,
      lineHeight: Height.height24,
    },
    containerStyle: {
      borderWidth: Dimension.xxxxSmall2,
      borderColor: theme.colors.borderShadow,
      borderRadius: BorderRadius.medium2,
      overflow: Overflow.HIDDEN,
      height: Height.height300,
    },
    inputConatiner: {
      flex: Flex.flex1,
      textAlign: POSITION.left,
      textAlignVertical: POSITION.top,
      fontFamily: Fonts.interRegular,
      fontSize: FontSizes.fontMedium1,
      color: theme.colors.text,
      height: Height.height300,
      paddingHorizontal: Spacing.medium1,
      paddingVertical: Spacing.medium2,
    },
    inputParentStyle: {
      marginBottom: Spacing.small4,
    },
    normalInput: {
      height: Height.height48,
    },
    normalInputParentStyle: {
      marginTop: Spacing.medium4,
    },
    alertTitle: {
      fontFamily: Fonts.workSansSemiBold,
      fontSize: FontSizes.fontMedium3,
      color: theme.colors.text,
      lineHeight: Height.height24,
      marginBottom: Spacing.large3,
    },
    alertDesc: {
      fontFamily: Fonts.interRegular,
      fontSize: FontSizes.fontMedium1,
      color: theme.colors.text,
      lineHeight: Height.height24,
      marginBottom: Spacing.large3,
    },
    btnConatiner: {
      width: Percentages.hundred,
    },
  });
