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
  Spacing,
  Width,
  windowHeight,
} from '@constants/common';
import { DarkTheme, LightTheme } from '@styles/theme/theme';
import { StyleSheet } from 'react-native';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    mainContainer: {
      flex: Dimension.xxxxSmall2,
      backgroundColor: theme.colors.background,
    },
    container: {
      flex: Dimension.xxxxSmall2,
      backgroundColor: theme.colors.safeAreaViewBackground,
    },
    courtContainer: {
      paddingHorizontal: Spacing.medium4,
      marginBottom: Spacing.xxxLarge4,
    },
    image: {
      height: windowHeight * 0.25,
      justifyContent: Alignment.flex_start,
      marginBottom: Spacing.large3,
    },
    favoriteIcon: {
      position: Position.absolute,
      top: Spacing.medium1,
      right: Spacing.medium1,
    },
    titleContainer: {
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_between,
      alignItems: Alignment.center,
    },
    title: {
      fontFamily: Fonts.workSansSemiBold,
      fontSize: FontSizes.fontLarge2,
    },
    editIcon: {
      marginLeft: Spacing.medium1,
    },
    courtInfo: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      marginTop: Spacing.small4,
    },
    courtsCount: {
      fontFamily: Fonts.sfProRegular,
      fontSize: FontSizes.fontMedium1,
    },
    aboutCourt: {
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontMedium5,
    },
    h3: {
      fontFamily: Fonts.sfProRegular,
      fontSize: FontSizes.fontMedium1,
      marginTop: Spacing.large3,
    },
    bottomSpace: {
      height: Dimension.xxxLarge1,
      backgroundColor: theme.colors.background,
    },
    pencilIcon: {
      marginBottom: Spacing.large2,
    },
    map: {
      height: 200,
      marginTop: Spacing.large3,
    },
    courtItemContainer: {
      marginTop: Spacing.small4,
      marginBottom: Spacing.small4,
    },
    showAvilibilitiesContainer: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
    },
    marginTop32: {
      marginTop: Spacing.xLarge3,
    },
    marginBottom8: {
      marginBottom: Spacing.small4,
    },
    marginLeft8: {
      marginLeft: 8,
    },
    contactTitle: {
      fontFamily: Fonts.sfProRegular,
      fontSize: FontSizes.fontMedium1,
    },
    mapTitle: {
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontMedium5,
      marginTop: Spacing.medium1,
    },
    openTimeContainer: {
      marginBottom: Spacing.small4,
      marginRight: 10,
    },
    distanceContainer: {
      flexDirection: FlexDirection.row,
    },
    distanceTimeRow: {
      flexDirection: FlexDirection.row,
      marginVertical: Spacing.medium1,
    },
    playerCheckedInTitle: {
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontMedium1,
      color: Color.arcticLime,
    },
    marginTop12: {
      marginTop: Spacing.medium2,
    },
    wheatherContainer: {
      borderWidth: BorderWidth.small1,
      borderColor: theme.colors.borderLine,
      marginTop: Spacing.large3,
      flexDirection: FlexDirection.row,
      backgroundColor:theme.colors.courtCardBG,
      width: Percentages.hundred,
      padding: Spacing.medium2,
      borderRadius: BorderRadius.medium4,
    },
    iconDegree: {
      flexDirection: FlexDirection.row,
      borderRightWidth: BorderWidth.small1,
      borderRightColor: Color.white,
      alignItems: Alignment.center,
    },
    degreeTitle: {
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontMedium1,
      paddingHorizontal: Spacing.medium2,
    },
    marginTop24: {
      marginTop: Spacing.large3,
    },
    btnContainer: {
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_between,
    },
    divider: {
      width: Percentages.hundred,
      height: Height.height1,
      marginVertical: Spacing.medium4,
      backgroundColor: Color.tabUnselected,
    },
    dummyImageStyle: {
      height: windowHeight * 0.25,
      overflow: 'hidden',
    },
    padding12: {
      paddingHorizontal: Spacing.medium2,
    },
    tabContainer: {
      paddingVertical: Spacing.large3,
      paddingHorizontal: Spacing.medium4,
      backgroundColor: theme.colors.safeAreaViewBackground,
    },
    editCourtIcon: {
      marginLeft: Spacing.medium4,
      alignItems: Alignment.center,
      justifyContent: Alignment.center,
      backgroundColor: theme.colors.primary, 
    },
    paddingLeft8: {
      paddingLeft: Spacing.small4,
    },
    paddingLeft4: {
      paddingLeft: Spacing.small2,
    },
    contentContainer: {
      paddingHorizontal: Spacing.large3,
      alignItems: Alignment.center,
      backgroundColor: theme.colors.safeAreaViewBackground,
      flex: Flex.flex1,
    },
    iconBg:{
      borderRadius: BorderRadius.extraLarge, 
      backgroundColor: theme.colors.primary, 
      padding: Spacing.small3 
    }
  });
