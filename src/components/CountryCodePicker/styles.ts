import {
  Alignment,
  BorderRadius,
  Color,
  Dimension,
  FlexDirection,
  Fonts,
  FontSizes,
  Percentages,
  Spacing,
  Thickness,
} from '@constants/common';
import { DarkTheme, LightTheme } from '@styles/theme/theme';
import { rf, rh, rw } from '@utils/commonUtils';
import { StyleSheet } from 'react-native';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    container: {
      flex: Spacing.xSmall1,
      justifyContent: Alignment.center,
    },
    modalContainer: {
      flex: Spacing.xSmall1,
      justifyContent: Alignment.flex_end,
      backgroundColor: Color.transparentLightBlack,
    },
    modalContent: {
      backgroundColor: theme.colors.background,
      borderTopLeftRadius: Spacing.large2,
      borderTopRightRadius: Spacing.large2,
      maxHeight: Percentages.percent95,
      minHeight: Percentages.percent20,
    },
    searchInput: {
      fontSize: rf(FontSizes.fontMedium3),
      fontFamily: Fonts.workSansMedium,
      borderBottomWidth: Spacing.xxSmall,
      height: Percentages.hundred,
      paddingBottom: Spacing.xxSmall,
    },
    countryItem: {
      paddingVertical: rh(Spacing.small4),
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      justifyContent: Alignment.space_between,
    },
    inputParent: {
      marginBottom: Spacing.xxSmall,
    },
    itemSeparator: {
      height: Spacing.xSmall1,
      backgroundColor: Color.dimGray,
      width: Percentages.hundred,
    },
    listContainerStyle: {
      paddingBottom: rh(Dimension.dimension110),
    },
    pickerHeader: {
      paddingVertical: rh(Spacing.small4),
      paddingHorizontal: rw(Spacing.medium4),
      backgroundColor: theme.colors.searchInputBackground,
      borderTopLeftRadius: Spacing.large2,
      borderTopRightRadius: Spacing.large2,
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      justifyContent: Alignment.space_between,
    },
    closeIcon: {
      padding: Spacing.small1,
    },
    bodyContainer: {
      paddingHorizontal: rw(Spacing.medium4),
      marginTop: rh(Spacing.medium2),
    },
    basedOnLocationWrapper: {
      justifyContent: Alignment.center,
      paddingHorizontal: rw(Spacing.medium4),
      paddingVertical: rw(Spacing.medium2),
      borderRadius: BorderRadius.medium4,
      backgroundColor: theme.colors.searchInputBackground,
      marginTop: rh(Spacing.small2),
      marginBottom: rh(Spacing.small4),
    },
    inputContainer: {
      height: Dimension.medium1,
    },
  });
