import {
  Alignment,
  BorderRadius,
  BorderWidth,
  Color,
  CountInt,
  Dimension,
  FlexDirection,
  Fonts,
  FontSizes,
  FontWeight,
  Height,
  Percentages,
  Position,
  Spacing,
  Thickness,
  Width,
} from '@constants/common';
import { StyleSheet } from 'react-native';

import { LightTheme, DarkTheme } from '@styles/theme/theme';
import { rh } from '@utils/commonUtils';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    userContainer: {
      borderTopColor: theme.colors.border,
      borderTopWidth: Thickness.small1,
      paddingLeft: Spacing.medium4,
    },
    groupUserContainer: {
      borderBottomColor: theme.colors.border,
      borderBottomWidth: Thickness.small1,
      paddingHorizontal: Spacing.medium4,
    },
    safeAreaContainer: {
      flex: Dimension.xxxxSmall2,
      backgroundColor: theme.colors.background,
    },
    headingContainer: {
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_between,
      paddingHorizontal: Spacing.medium4,
      paddingVertical: Spacing.medium4,
    },
    headerTitle: {
      fontFamily: Fonts.workSansMedium,
      fontWeight: FontWeight.semiBold,
      fontSize: FontSizes.fontMedium3,
      color: theme.colors.text,
      lineHeight: Height.height24,
    },
    addPlayerText: {
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontMedium1,
      color: theme.colors.scheduleTitle,
      lineHeight: Height.height24,
    },
    headerStyle: {
      backgroundColor: theme.colors.background,
      paddingVertical: Spacing.medium1,
      paddingHorizontal: Spacing.medium4,
    },
    container: {
      flex: Dimension.xxxxSmall2,
      backgroundColor: theme.colors.background,
    },
    animatedContainer: {
      flexDirection: FlexDirection.row,
      height: Percentages.hundred,
    },
    deleteContainer: {
      backgroundColor: Color.backgroundDelete,
      justifyContent: Alignment.center,
      alignItems: Alignment.center,
      width: Width.width80,
      height: Percentages.hundred,
    },
    editContainer: {
      backgroundColor: Color.backgroundEdit,
      justifyContent: Alignment.center,
      alignItems: Alignment.center,
      width: Width.width80,
      height: Percentages.hundred,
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
      marginBottom: Spacing.medium4,
    },
    inputContainer: {
      width: Percentages.percent80,
      justifyContent: Alignment.center,
      height: Height.height30,
    },
    searchInput: {
      fontSize: FontSizes.fontMedium1,
      fontFamily: Fonts.interRegular,
      paddingVertical: Spacing.xxSmall,
    },
    groupContainer: {
      borderTopColor: theme.colors.border,
      borderTopWidth: Thickness.small1,
      paddingHorizontal: Spacing.medium4,
      paddingBottom: Spacing.medium2,
      paddingTop: Spacing.small3,
    },
    groupDescription: {
      color: theme.colors.scheduleTitle,
      fontSize: FontSizes.fontSmall4,
      fontFamily: Fonts.interRegular,
      fontWeight: FontWeight.medium,
      lineHeight: Height.height20,
      marginTop: 2,
    },
    groupName: {
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontMedium1,
      fontWeight: FontWeight.medium,
      color: theme.colors.text,
      lineHeight: Height.height24,
    },
    groupDescriptionContainer: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
    },
    groupItemsContainer: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      width: Percentages.percent80,
    },
    avatar: {
      width: Width.width48,
      height: Height.height48,
      borderRadius: BorderRadius.large4,
      marginRight: Spacing.medium2,
    },
    listHeaderContainerStyle: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      justifyContent: Alignment.space_between,
      paddingVertical: Spacing.large3,
      paddingHorizontal: Spacing.medium4,
      backgroundColor: theme.colors.cardLocationBg,
      marginBottom: Spacing.small2,
      borderTopLeftRadius: BorderRadius.large2,
      borderTopRightRadius: BorderRadius.large2,
    },
    popupHeaderCrossIcon: {
      padding: Spacing.small2,
    },
    marginTop16: {
      marginTop: Spacing.medium4,
    },
    continueButtonWrapper: {
      width: Percentages.percent90,
      alignSelf: Alignment.center,
      justifyContent: Alignment.center,
    },
    continueButton: {
      height: rh(Spacing.large2),
      marginBottom: rh(Spacing.medium4),
    },
    moreOptions: {
      borderRadius: Spacing.medium4,
      alignItems: Alignment.flex_end,
      height: Percentages.hundred,
      paddingTop: Spacing.small2,
    },
    groupContainerStyle: {
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_between,
    },
    groupMembersLoaderContainer: {
      flex: Dimension.xxxxSmall2,
      position: Position.absolute,
      top: Percentages.percent40,
      left: Spacing.small2,
      right: Spacing.small2,
      zIndex: CountInt.count1,
    },
    flexFull: {
      flex: Dimension.xxxxSmall2,
    },
    width90: {
      width: Percentages.percent90,
    },
  });
