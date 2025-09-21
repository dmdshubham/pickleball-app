import { StyleSheet } from 'react-native';
import {
  Color,
  Spacing,
  Percentages,
  BorderRadius,
  FlexDirection,
  Alignment,
  Dimension,
  FontWeight,
  FontSizes,
  BorderWidth,
  Height,
  Fonts,
  Width,
} from '@constants/common';
import { rw } from '@utils/commonUtils';
import { LightTheme, DarkTheme } from '@styles/theme/theme';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    modalView: {
      width: Percentages.hundred,
      backgroundColor: theme.colors.background,
      borderTopStartRadius: Spacing.large3,
      borderTopEndRadius: Spacing.large3,
      shadowColor: theme.colors.background,
      shadowOffset: {
        width: Dimension.xxxxSmall1,
        height: Spacing.small1,
      },
      shadowOpacity: 0.6,
      shadowRadius: BorderRadius.small2,
      elevation: 5,
      maxHeight: Percentages.percent90,
    },
    topHeadingView: {
      backgroundColor: theme.colors.locationBg,
      borderTopStartRadius: Spacing.large3,
      borderTopEndRadius: Spacing.large3,
      flexDirection: FlexDirection.row,
      padding: Spacing.large3,
    },
    headingTitleView: {
      flexDirection: FlexDirection.row,
      flex: Spacing.xSmall1,
      alignItems: Alignment.center,
    },
    closeImgStyle: {
      width: Dimension.xSmall2,
      alignItems: Alignment.center,
      justifyContent: Alignment.center,
      backgroundColor: theme.colors.iconBackground,
      height: Dimension.xSmall2,
      borderRadius: Dimension.xxxSmall4,
    },
    countStyle: {
      color: theme.colors.primary,
      marginTop: Spacing.small2,
      marginLeft: Spacing.medium4,
    },
    flatlistStyle: {
      gap: Spacing.medium4,
    },
    listMainStyle: {
      marginHorizontal: Spacing.medium4,
      marginTop: Spacing.large3,
    },
    clearFiltersWrapper: {
      flexDirection: FlexDirection.row,
      width: Percentages.percent80,
      justifyContent: Alignment.space_between,
      alignItems: Alignment.center,
    },
    optionWrapper: {
      borderRadius: Spacing.large3,
      borderWidth: 1,
      paddingHorizontal: Spacing.large2,
      paddingVertical: Spacing.small3,
      marginHorizontal: Spacing.small1,
      marginVertical: Spacing.small4,
    },
    optionText: {
      color: theme.colors.text,
      fontWeight: FontWeight.medium,
      fontSize: FontSizes.fontLarge2,
    },
    sectionBlockWrapper: {
      paddingHorizontal: Spacing.large3,
    },
    sectionBlock: {
      marginTop: Spacing.large3,
    },
    sectionBlockTitle: {
      paddingBottom: Spacing.medium2,
    },
    sectionBlockTitleText: {
      color: theme.colors.text,
      fontWeight: FontWeight.medium,
      fontSize: FontSizes.fontMedium1,
      fontFamily: Fonts.workSansMedium,
      lineHeight: Spacing.large3,
    },
    sectionBlockContent: {
      flexDirection: FlexDirection.row,
      flexWrap: 'wrap',
    },
    skillContainer: {
      marginTop: Spacing.medium2,
    },
    levelContainer: {
      padding: Spacing.medium4,
      backgroundColor: theme.colors.cardBackground,
      borderRadius: BorderRadius.medium4,
      marginVertical: Spacing.medium4,
    },
    toggleContainer: {
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_between,
    },
    inputContainer: {
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_between,
      alignItems: Alignment.center,
    },
    textInput: {
      width: Percentages.percent45,
      textAlign: Alignment.center,
      fontSize: FontSizes.fontLarge6,
      color: theme.colors.text,
      borderBottomWidth: BorderWidth.small1,
      borderBottomColor: Color.spanishGray,
    },
    paddingBottom50: { paddingBottom: 50 },
    bottomTexts: {
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_between,
      marginVertical: Spacing.xLarge2,
      width: Percentages.hundred,
    },
    sliderContainer: {
      width: Percentages.hundred,
    },
    skillDesText: {
      marginBottom: rw(Spacing.medium4),
    },
    skillOptionalText: {
      lineHeight: rw(Height.height24),
      marginBottom: rw(Spacing.medium4),
    },
    selectedOption: {
      backgroundColor: theme.colors.primary,
      borderColor: theme.colors.primary,
    },
    unselectedOption: {
      backgroundColor: Color.transparent,
      borderColor: theme.colors.borderWhite,
    },
    marginTop10: {
      marginTop: Spacing.medium1,
    },
    divider: {
      width: Percentages.hundred,
      height: Height.height1,
      marginVertical: Spacing.medium4,
      backgroundColor: theme.colors.tabUnselected,
    },
    container: {
      paddingHorizontal: Spacing.medium4,
    },
    inputContainerStyle: {
      marginTop: Spacing.large1,
    },
    inputContainerStyle24: {
      marginTop: Spacing.large3,
    },

    numberContainer: {
      flexDirection: FlexDirection.row,
      flexWrap: FlexDirection.wrap,
      justifyContent: Alignment.space_between,
    },
    item: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      width: Percentages.percent30,
      marginVertical: Spacing.medium2,
      justifyContent: Alignment.center,
    },
    itemEnd: {
      justifyContent: Alignment.flex_end,
    },
    itemStart: {
      justifyContent: Alignment.flex_start,
    },
    text: {
      width: Width.width32,
      color: theme.colors.text,
      marginRight: Spacing.small4,
      fontWeight: FontWeight.medium,
      fontSize: FontSizes.fontMedium1,
    },
    headerText: {
      fontSize: FontSizes.fontMedium5,
      fontWeight: FontWeight.medium,
    },
    modalHeight: {
      maxHeight: Percentages.hundred,
    },
    popupBakcground: {
      backgroundColor: theme.colors.background,
    },
  });
