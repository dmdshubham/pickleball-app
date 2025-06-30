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
  ResizeMode,
  Spacing,
  windowHeight,
  windowWidth,
} from '@constants/common';
import { Overflow } from '@enums/ENUM';
import { LightTheme, DarkTheme } from '@styles/theme/theme';

export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    container: {
      flex: Flex.flex1,
      backgroundColor: theme.colors.background,
    },
    innerView: {
      backgroundColor: theme.colors.safeAreaViewBackground,
    },
    footerStyle: {
      marginHorizontal: Spacing.medium4,
    },
    listItemStyle: {
      width: windowWidth - Spacing.xLarge3,
    },
    imageViewStyle: {
      paddingVertical: Spacing.xxSmall,
    },
    itemBannerStyle: {
      resizeMode: ResizeMode.cover,
    },
    loaderContainer: {
      alignItems: Alignment.center,
      justifyContent: Alignment.center,
      backgroundColor: Color.transparentGrey,
      height: windowHeight - Spacing.spacing350,
    },
    loaderContainerFull: {
      alignItems: Alignment.center,
      justifyContent: Alignment.center,
      backgroundColor: Color.transparentGrey,
      height: windowHeight,
    },
    loaderStyle: {
      backgroundColor: Color.transparent,
    },
    bottomSpace: {
      marginBottom: Spacing.medium4,
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      justifyContent: Alignment.space_between,
      height: Height.height56,
      paddingHorizontal: Spacing.medium4,
      alignSelf: Alignment.stretch,
      marginTop: Spacing.medium4,
      borderRadius: BorderRadius.medium4,
      overflow: Overflow.HIDDEN,
    },
    noSpace: {
      marginTop: Spacing.xxSmall,
      marginBottom: Spacing.medium1,
      marginHorizontal: Spacing.medium4,
    },
    noSpaceDeals: {
      marginTop: Spacing.large2,
      marginBottom: Spacing.xxSmall,
      marginHorizontal: Spacing.medium4,
    },
    noSpaceNews: {
      marginTop: Spacing.medium1,
      marginBottom: Spacing.small3,
      marginHorizontal: Spacing.medium4,
    },
    redColorLogo: {
      backgroundColor: Color.redLogo,
    },
    orangeColorLogo: {
      backgroundColor: Color.orangeLogo,
    },
    lightOrangeColorLogo: {
      backgroundColor: Color.lightOrangeLogo,
    },
    blueColorLogo: {
      backgroundColor: Color.blueLogo,
    },
    purpleColorLogo: {
      backgroundColor: Color.purpleLogo,
    },
    bannerTitleStyle: {
      marginTop: Spacing.xxSmall,
      marginBottom: Spacing.xxSmall,
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontSmall4,
      lineHeight: Height.height20,
      color: Color.white,
    },
    headerTitle: {
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontMedium1,
      color: theme.colors.text,
    },
    headerContainer: {
      backgroundColor: theme.colors.headerBackground,
    },
    noMarginLeft: {
      marginLeft: Spacing.xxSmall,
    },
    smallMarginLeft: {
      marginLeft: Spacing.small5,
    },
    accessLocationContainer: {
      flex: Dimension.xxxxSmall2,
      marginTop: Spacing.large2,
    },
    margin0: {
      marginHorizontal: Spacing.xxSmall,
    },
  });
