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
  Spacing,
} from '@constants/common';
import { LightTheme, DarkTheme } from '@styles/theme/theme';
import { StyleSheet } from 'react-native';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    header: {
      backgroundColor: theme.colors.courtCardBG,
      height: Height.height80,
      padding: Spacing.xSmall1,
      justifyContent: Alignment.center,
      alignItems: Alignment.center,
      marginBottom: Spacing.large1,
      borderBottomWidth:Spacing.xSmall1,
      borderBlockColor:theme.colors.deviderLine
    },
    headerText: {
      fontFamily: Fonts.workSansMedium,
      color: theme.colors.text,
      fontSize: FontSizes.fontMedium1,
      lineHeight: Height.height24,
      marginHorizontal: Spacing.medium2,
      fontWeight: FontWeight.medium,
    },
    overlay: {
      flex: Flex.flex1,
      backgroundColor: Color.transparent,
    },
    dropdownContainer: {
      position: Position.absolute,
      backgroundColor: theme.colors.safeAreaViewBackground,
      paddingBottom: Spacing.medium4,
      height: Percentages.hundred,
    },
    card: {
      backgroundColor: theme.colors.courtCardBG,
      height: Height.height80,
      borderRadius: BorderRadius.medium4,
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      paddingHorizontal: Spacing.medium4,
      marginHorizontal: Spacing.medium4,
      marginTop: Spacing.medium4,
    },
    contentView: { marginLeft: Spacing.medium1 },
    cardTitle: {
      fontFamily: Fonts.workSansMedium,
      color: theme.colors.text,
      fontSize: FontSizes.fontMedium2,
      lineHeight: Height.height24,
    },
    cardSubtitle: {
      fontFamily: Fonts.workSansRegular,
      color: theme.colors.text,
      fontSize: FontSizes.fontSmall4,
      lineHeight: Height.height20,
    },
    headerContent: {
      alignItems: Alignment.center,
      justifyContent: Alignment.center,
      flexDirection: FlexDirection.row,
    },
    headerSubtitle: {
      fontFamily: Fonts.sfProRegular,
      color: Color.aquaMarine1,
      fontSize: FontSizes.fontSmall4,
      lineHeight: Height.height20,
      marginTop: Spacing.small2,
    },
  });
