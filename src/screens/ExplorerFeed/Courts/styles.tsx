import { StyleSheet } from 'react-native';
import {
  Alignment,
  BorderRadius,
  Color,
  Dimension,
  Flex,
  FlexDirection,
  Fonts,
  FontSizes,
  Height,
  Spacing,
  windowHeight,
} from '@constants/common';
import { rh } from '@utils/commonUtils';
import { DarkTheme, LightTheme } from '@styles/theme/theme';
import { isiOS } from '@constants/platform';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    container: {
      flexGrow: Flex.flex1,
    },
    flexGrow: {
      flexGrow: Flex.flex1,
    },
    hrFlex: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      paddingHorizontal: Spacing.medium4,
      justifyContent: Alignment.space_between,
    },
    subContainer: {
      marginTop: Spacing.large3,
      flex: Dimension.xxxxSmall2,
    },
    listView: {
      height: windowHeight - Height.height100,
      paddingHorizontal: Spacing.medium4,
      paddingBottom: Dimension.xxSmall1,
      flex: Dimension.xxxxSmall2,
    },
    mapView: {
      flex: Dimension.xxxxSmall2,
      flexGrow: Dimension.xxxxSmall2,
    },
    noCourtsView: {
      flexGrow: Flex.flex1,
      height: windowHeight,
      flex: Dimension.xxxxSmall2,
      marginHorizontal: Spacing.large3,
    },
    listFooterStyle: {
      justifyContent: Alignment.center,
      alignItems: Alignment.center,
      paddingVertical: Spacing.medium1,
      marginBottom: rh(Spacing.large2),
    },
    noLocationContainer: {
      marginBottom: Spacing.xxLarge3,
      flex: Flex.flex10,
      justifyContent: Alignment.center,
    },
    fullFlex: {
      flex: Dimension.xxxxSmall2,
    },
    TextRowWrapper: {
      flexDirection: FlexDirection.row,
      paddingHorizontal: Spacing.large1,
      justifyContent: Alignment.space_between,
      marginTop: Spacing.large3,
    },
    currentLocationContainer: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      padding: Spacing.small1,
      backgroundColor: Color.lightGrey,
      marginVertical: Spacing.small4,
    },
    currentLocationText: {
      marginLeft: Spacing.small4,
      fontSize: FontSizes.fontMedium1,
      fontFamily: Fonts.workSansMedium,
      color: Color.greyDark,
    },
    contentContainer: {
      flex: Dimension.xxxxSmall2,
    },
    checkItemContainer: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
    },
    marginLeft8: {
      marginLeft: Spacing.small4,
    },
    dropdownContainer: {
      height: isiOS ? Height.height180 : Height.height190,
    },
  });
