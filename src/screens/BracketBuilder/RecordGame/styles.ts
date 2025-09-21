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
  Height,
  Percentages,
  Position,
  Spacing,
} from '@constants/common';
import { isiOS } from '@constants/platform';
import { DarkTheme, LightTheme } from '@styles/theme/theme';
import { rw } from '@utils/commonUtils';
import { StyleSheet } from 'react-native';

export const createRecordGameStyles = (
  theme: typeof LightTheme | typeof DarkTheme,
) =>
  StyleSheet.create({
    safeArea: {
      backgroundColor: theme.colors.background,
      paddingTop: Spacing.xxSmall,
    },
    container: {
      flex: Spacing.xSmall1,
      paddingHorizontal: rw(Spacing.large3),
    },
    playNowText: {
      marginTop: Spacing.large3,
    },
    enterTheDetailsText: {
      marginTop: Spacing.large1,
    },
    eventNameInput: {
      marginTop: Spacing.large2,
      marginBottom: Spacing.xxSmall,
    },
    eventInputStyle: {
      marginTop: Spacing.small4,
      minHeight: Dimension.xSmall3,
      height: null,
      borderWidth: BorderWidth.small1,
      borderColor: theme.colors.borderLine,
      borderRadius: BorderRadius.medium2,
      paddingHorizontal: Spacing.medium2,
      paddingVertical: isiOS ? Spacing.medium1 : Spacing.xxSmall,
    },
    toggleOptionWrapper: {
      marginTop: rw(Spacing.large2),
    },
    locationBottomSheet: {
      height: Percentages.percent90,
      paddingHorizontal: Spacing.xxSmall,
      borderTopLeftRadius: BorderRadius.large4,
      borderTopRightRadius: BorderRadius.large4,
    },
    listHeaderContainerStyle: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      justifyContent: Alignment.space_between,
      paddingHorizontal: Spacing.large3,
      backgroundColor: theme.colors.cardLocationBg,
      marginBottom: Spacing.large3,
      borderTopLeftRadius: BorderRadius.large4,
      borderTopRightRadius: BorderRadius.large4,
      height: Height.height64,
    },
    popupHeaderCrossIcon: {
      padding: Spacing.small2,
    },
    locationListContainer: {
      flex: Spacing.xSmall1,
      paddingHorizontal: Spacing.medium4,
    },
    buttonWrapper: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      justifyContent: Alignment.space_between,
      paddingHorizontal: rw(Spacing.large3),
      paddingVertical: rw(Spacing.small2),
      marginBottom: Spacing.xxLarge3,
    },
    addLocationWrapper: {
      backgroundColor: Color.utilGray,
      borderRadius: BorderRadius.medium4,
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      paddingHorizontal: rw(Spacing.medium4),
      paddingVertical: rw(Spacing.small4),
      marginTop: Spacing.large2,
    },
    profileEdit: {
      justifyContent: Alignment.center,
      alignItems: Alignment.center,
      backgroundColor: theme.colors.primary,
      width: Spacing.xLarge3,
      height: Spacing.xLarge3,
      borderRadius: Spacing.xLarge3 / Spacing.small1,
    },
    valueTextWrapper: {
      flex: Spacing.xSmall1,
      marginHorizontal: rw(Spacing.medium4),
    },
    label: {
      color: Color.white,
      fontSize: FontSizes.fontMedium1,
      fontFamily: Fonts.workSansMedium,
      marginVertical: Spacing.large1,
    },
    calendarIconBg: {
      height: Dimension.xSmall3,
      width: Dimension.xSmall3,
      borderRadius: Dimension.xSmall3 / CountInt.count2,
      backgroundColor: Color.lightGray,
      justifyContent: Alignment.center,
      alignItems: Alignment.center,
    },
    eventNameInputStyle: {
      height: null,
      paddingVertical: Spacing.xxSmall,
      borderBottomWidth: Spacing.xxSmall,
      fontSize: FontSizes.fontMedium1,
      fontFamily: Fonts.interRegular,
      lineHeight: Spacing.large3,
    },
    indicatorComponent: {
      position: Position.absolute,
      justifyContent: Alignment.center,
      alignItems: Alignment.center,
      height: Percentages.hundred,
      zIndex: CountInt.count2,
      width: Percentages.hundred,
      backgroundColor: Color.transparentLightBlack,
    },
  });
