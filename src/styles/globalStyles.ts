import { StyleSheet } from 'react-native';
import {
  AdFullWidthWithPadding,
  Alignment,
  BorderRadius,
  BorderWidth,
  Color,
  CountInt,
  Dimension,
  Elevation,
  Flex,
  FlexDirection,
  FontSizes,
  FontWeight,
  Fonts,
  HOME_CARD_FULL_WIDTH,
  HOME_CARD_WIDTH,
  Height,
  HomeAdDimention,
  NewsAdDimention,
  Opacity,
  Percentages,
  PointValue,
  Position,
  Radius,
  Spacing,
  Width,
  windowHeight,
  windowWidth,
  zIndex,
} from '../constants/common';
import { isAndroid, isiOS } from '../constants/platform';
import { DarkTheme, LightTheme } from './theme/theme';
import { Overflow } from '@enums/ENUM';
import { calculateAdHeight } from '@utils/commonUtils';

const globalStyles = StyleSheet.create({
  primaryText: {
    color: Color.white,
    fontSize: FontSizes.fontLarge6,
    lineHeight: Spacing.xxLarge3,
    fontFamily: Fonts.workSansMedium,
    fontWeight: FontWeight.medium,
  },
  secondaryText: {
    fontFamily: Fonts.sfProRegular,
    fontSize: FontSizes.fontSmall2,
    color: Color.white,
    lineHeight: Spacing.medium4,
  },
  subHeading: {
    fontFamily: Fonts.sfProRegular,
    fontSize: FontSizes.fontMedium1,
    color: Color.white,
    lineHeight: Spacing.large3,
    marginTop: Spacing.small4,
  },
  header2: {
    fontSize: FontSizes.fontMedium1,
    lineHeight: Spacing.large3,
    fontFamily: Fonts.workSansMedium,
    fontWeight: FontWeight.medium,
  },
  header3: {
    fontSize: FontSizes.fontMedium1,
    lineHeight: Spacing.large3,
    fontFamily: Fonts.workSansMedium,
    marginLeft: Spacing.small2,
    fontWeight: FontWeight.medium,
  },
  normalText: {
    color: Color.white,
    fontSize: FontSizes.fontSmall2,
    lineHeight: Spacing.medium3,
    fontFamily: Fonts.sfProRegular,
  },
  smallText: {
    color: Color.white,
    fontSize: FontSizes.fontSmall0,
    lineHeight: Spacing.medium4,
    fontFamily: Fonts.sfProRegular,
  },
  footer: {
    marginTop: Spacing.large3,
    alignItems: Alignment.center,
  },
  imgBgContainer: {
    flexGrow: Spacing.xSmall1,
    padding: Spacing.large3,
    justifyContent: Alignment.flex_end,
  },
  margin50: {
    marginTop: isAndroid ? Spacing.large2 : Spacing.xxSmall,
    marginBottom: Spacing.large3,
  },
  marginRight12: {
    marginRight: Spacing.medium2,
  },
  marginBottom16: {
    marginBottom: Spacing.medium4,
  },
  marginBottom11: {
    marginBottom: 11.5,
  },
  marfinLeft8: {
    marginLeft: Spacing.small4,
  },
  centeredView: {
    flex: Spacing.xSmall1,
    justifyContent: Alignment.flex_end,
    paddingTop: Spacing.xxLarge3,
    alignItems: Alignment.center,
    backgroundColor: 'rgba(103, 101, 109, 0.7)',
  },
  blurBackground: {
    backgroundColor: 'rgba(28, 19, 51, 0.30)',
  },
  modalView: {
    width: Percentages.hundred,
    backgroundColor: Color.black,
    borderTopStartRadius: Spacing.large3,
    borderTopEndRadius: Spacing.large3,
    shadowColor: Color.black,
    shadowOffset: {
      width: Dimension.xxxxSmall1,
      height: Spacing.small1,
    },
    shadowOpacity: Opacity.opacity2,
    shadowRadius: BorderRadius.small2,
    elevation: Height.height5,
    paddingBottom: Dimension.medium1,
    maxHeight: Percentages.percent90,
  },
  extraStyle: {
    marginBottom: Spacing.medium4,
    width: Percentages.percent80,
  },
  points: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
  },
  topTabText: {
    color: Color.white,
    fontSize: FontSizes.fontLarge2,
    lineHeight: Spacing.xLarge3,
    fontFamily: Fonts.workSansMedium,
    fontWeight: FontWeight.medium,
  },
  topDisableTabText: {
    color: Color.aquaMarine1,
    fontSize: FontSizes.fontLarge2,
    lineHeight: Spacing.xLarge3,
    fontFamily: Fonts.workSansMedium,
    fontWeight: FontWeight.medium,
  },
  marginBottom8: {
    marginBottom: Spacing.small4,
  },
  marginTop16: {
    marginTop: Spacing.medium4,
  },
  dropdownContainer: {
    height: isiOS ? Height.height190 : Height.height200,
  },
  marginTop24: {
    marginTop: Spacing.large3,
  },
  width80: {
    width: Percentages.percent80,
  },
  marginTop8: {
    marginTop: Spacing.small4,
  },
  marginBottom18: {
    marginBottom: Spacing.large1,
  },
  marginTop4: {
    marginTop: Spacing.small2,
  },
  yelloCircle: {
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
    backgroundColor: Color.arcticLime,
    width: Dimension.xSmall3,
    height: Dimension.xSmall3,
    borderRadius: Dimension.medium1 / 2,
  },
  editPencil: {
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
    backgroundColor: Color.arcticLime,
    width: Dimension.xSmall3,
    height: Dimension.xSmall3,
    borderRadius: Dimension.xSmall3 / 2,
  },
  flex1: {
    flex: Flex.flex1,
  },
  flexGrow1: {
    flexGrow: Flex.flex1,
  },
  marginBottom40: {
    marginBottom: Spacing.xxLarge3,
  },
  loadingStyle: {
    flex: Flex.flex1,
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
    position: Position.absolute,
    top: Spacing.xxSmall,
    bottom: Spacing.xxSmall,
    left: Spacing.xxSmall,
    right: Spacing.xxSmall,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    zIndex: 1000,
  },
  dotSeperator: {
    backgroundColor: Color.arcticLime,
    height: Dimension.xxxSmall1,
    width: Dimension.xxxSmall1,
    borderRadius: Dimension.xxxSmall1,
    marginHorizontal: Spacing.small3,
  },
  whiteDotSeparator: {
    backgroundColor: Color.white,
  },
  safeAreaView: {
    flex: 1,
    backgroundColor: Color.black,
  },
  marginBottom24: {
    marginBottom: Spacing.large3,
  },
  safeareaViewStyle: {
    flex: Dimension.xxxxSmall2,
    backgroundColor: Color.black,
    paddingTop: Spacing.large3,
  },
  indicatorOverlay: {
    backgroundColor: Color.transparent,
  },
  largePadding: {
    padding: Spacing.large3,
  },
  bottomLargePadding: {
    paddingBottom: Spacing.xxxxLarge2,
  },
  fullHeightModal: {
    height: Percentages.percent90,
  },
  listBottomView: {
    height: Dimension.xLarge2,
  },
  listBottomLargeView: {
    height: Height.height300,
  },
  flexGrow: {
    flexGrow: Spacing.xSmall1,
  },
  shadow: {
    elevation: Elevation.elevation5,
    shadowColor: Color.black,
    shadowOffset: {
      height: Height.height10,
      width: Width.width1,
    },
    shadowOpacity: Opacity.opacity3,
    shadowRadius: Radius.radius10,
  },
  modalStyle: { width: Percentages.hundred, alignSelf: Alignment.center },
  blurViewStyle: {
    position: Position.absolute,
    top: Spacing.xxSmall,
    left: Spacing.xxSmall,
    bottom: Spacing.xxSmall,
    right: Spacing.xxSmall,
  },
  headerContainer: {
    backgroundColor: Color.chineseBlack,
  },
  headerTitle: {
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontMedium1,
    color: Color.white,
  },
  cardStyle: {
    backgroundColor: Color.chineseBlack,
    borderRadius: BorderRadius.medium2,
    padding: Spacing.medium4,
  },
  cardBorder: {
    borderWidth: BorderWidth.small1,
    borderColor: Color.textLight,
    overflow: Overflow.HIDDEN,
    padding: BorderWidth.extraSmall03,
  },
  bgBlack: {
    backgroundColor: Color.black,
  },
  paddingBottom64: {
    paddingBottom: Height.height64,
  },
  marginBottom64: {
    marginBottom: Height.height64,
  },
  backgroundColorJetBlack: { backgroundColor: Color.jetBlack },
  backgroundColorChineseBlack: { backgroundColor: Color.chineseBlack },
  headingStyle: {
    fontSize: FontSizes.fontMedium3,
    fontFamily: Fonts.workSansSemiBold,
    color: Color.arcticLime,
    lineHeight: Spacing.large3,
    marginBottom: Spacing.medium4,
  },
  divider: {
    height: Spacing.xSmall1,
    backgroundColor: Color.textLight,
    marginVertical: Spacing.small4,
  },
  homeBannerAd: {
    marginHorizontal: Spacing.medium4,
    width: AdFullWidthWithPadding,
    height: calculateAdHeight(HomeAdDimention),
    borderRadius: Spacing.medium4,
    marginVertical: Spacing.small4,
  },
  newsStripAd: {
    alignSelf: Alignment.center,
    width: AdFullWidthWithPadding,
    height: calculateAdHeight(NewsAdDimention),
    borderRadius: BorderRadius.small4,
  },
  lookingToFriendLoadingStyle: {
    flex: Flex.flex1,
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
    position: Position.absolute,
    top: Spacing.xxSmall,
    bottom: Spacing.xxSmall,
    left: Spacing.xxSmall,
    right: Spacing.xxSmall,
    backgroundColor: Color.white,
    zIndex: zIndex.zIndex1000,
  },
});

export default globalStyles;

export const toastThemeStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    toastContainer: {
      position: Position.absolute,
      top: Spacing.xLarge2,
      left: Spacing.large2,
      right: Spacing.large2,
      padding: Spacing.medium4,
      borderRadius: BorderRadius.small4,
      zIndex: zIndex.zIndex1000,
      elevation: CountInt.count4,
      borderWidth: BorderWidth.small1,
    },

    // Success/Warning/Info Toast Styles
    toastContainerSuccess: {
      position: Position.absolute,
      top: Spacing.xLarge2,
      left: Spacing.large2,
      right: Spacing.large2,
      padding: Spacing.medium4,
      borderRadius: BorderRadius.small4,
      zIndex: zIndex.zIndex1000,
      elevation: CountInt.count4,
      backgroundColor: theme.colors.courtCardBG,
      borderColor: theme.colors.borderLine,
      borderWidth: BorderWidth.small1,
    },

    // Error Toast Styles
    toastContainerError: {
      position: Position.absolute,
      top: Spacing.xLarge2,
      left: Spacing.large2,
      right: Spacing.large2,
      padding: Spacing.medium4,
      borderRadius: BorderRadius.small4,
      zIndex: zIndex.zIndex1000,
      elevation: CountInt.count4,
      backgroundColor: Color.red,
      borderColor: Color.red,
      borderWidth: BorderWidth.small1,
    },
    toastTitleWrapper: {
      flexDirection: FlexDirection.row,
      marginBottom: Spacing.small2,
    },
    toastTypeText: {
      marginLeft: Spacing.medium1,
    },
    toastMessage: {
      marginTop: Spacing.small2,
      color: theme.colors.buttonTitle,
    },

    // Success Toast Message
    toastMessageSuccess: {
      marginTop: Spacing.small2,
      color: theme.colors.contactListText,
    },

    // Error Toast Message
    toastMessageError: {
      marginTop: Spacing.small2,
      color: Color.white,
    },
    // Base toast title style
    toastTitle: {
      fontFamily: Fonts.workSansMedium,
      fontWeight: FontWeight.medium,
      color: theme.colors.buttonTitle,
    },

    // Success Toast Title
    toastTitleSuccess: {
      fontFamily: Fonts.workSansMedium,
      fontWeight: FontWeight.medium,
      color: Color.black,
    },

    // Error Toast Title
    toastTitleError: {
      fontFamily: Fonts.workSansMedium,
      fontWeight: FontWeight.medium,
      color: Color.white,
    },
    modalBackdrop: {
      flex: Flex.flex1,
      backgroundColor: Color.rgbaBlack,
      justifyContent: Alignment.center,
      alignItems: Alignment.center,
    },
    modalContainer: {
      width: Percentages.percent85,
      backgroundColor: theme.colors.background,
      borderRadius: BorderRadius.medium4,
      padding: Spacing.large3,
    },
    modalTitle: {
      marginBottom: Spacing.medium2,
    },
    modalMessage: {
      marginBottom: Spacing.large3,
    },
    errorImageWrapper: {
      alignSelf: Alignment.center,
    },
    blurViewStyle: {
      position: Position.absolute,
      top: Spacing.xxSmall,
      left: Spacing.xxSmall,
      bottom: Spacing.xxSmall,
      right: Spacing.xxSmall,
      backgroundColor: Color.blurBackground,
    },
  });

export const commonStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({
    primaryText: {
      color: theme.colors.text,
      fontSize: FontSizes.fontLarge6,
      lineHeight: Spacing.xxLarge3,
      fontFamily: Fonts.workSansMedium,
      fontWeight: FontWeight.medium,
    },
    secondaryText: {
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontSmall4,
      color: theme.colors.text,
      lineHeight: Spacing.medium4,
    },
    subHeading: {
      fontFamily: Fonts.sfProRegular,
      fontSize: FontSizes.fontMedium1,
      color: theme.colors.text,
      lineHeight: Spacing.large3,
      marginTop: Spacing.small4,
    },
    header2: {
      color: theme.colors.text,
      fontSize: FontSizes.fontMedium1,
      lineHeight: Spacing.large3,
      fontFamily: Fonts.workSansMedium,
      fontWeight: FontWeight.medium,
    },
    semiHeader: {
      color: theme.colors.text,
      fontSize: FontSizes.fontSmall4,
      fontFamily: Fonts.interRegular,
      fontWeight: FontWeight.medium,
    },
    header3: {
      fontSize: FontSizes.fontMedium1,
      lineHeight: Spacing.large3,
      fontFamily: Fonts.workSansMedium,
      fontWeight: FontWeight.medium,
      marginLeft: Spacing.small2,
    },
    normalText: {
      color: theme.colors.text,
      fontSize: FontSizes.fontSmall2,
      lineHeight: Spacing.medium3,
      fontFamily: Fonts.sfProRegular,
    },
    smallText: {
      color: theme.colors.text,
      fontSize: FontSizes.fontSmall0,
      lineHeight: Spacing.medium4,
      fontFamily: Fonts.sfProRegular,
    },
    footer: {
      marginTop: Spacing.large3,
      alignItems: Alignment.center,
    },
    imgBgContainer: {
      flexGrow: Spacing.xSmall1,
      padding: Spacing.large3,
      justifyContent: Alignment.flex_end,
    },
    margin50: {
      marginTop: isAndroid ? Spacing.large2 : Spacing.xxSmall,
      marginBottom: Spacing.large3,
    },
    marginRight12: {
      marginRight: Spacing.medium2,
    },
    marginBottom16: {
      marginBottom: Spacing.medium4,
    },
    marginBottom11: {
      marginBottom: 11.5,
    },
    marfinLeft8: {
      marginLeft: Spacing.small4,
    },
    centeredView: {
      flex: Spacing.xSmall1,
      justifyContent: Alignment.flex_end,
      alignItems: Alignment.center,
      backgroundColor: 'rgba(103, 101, 109, 0.7)',
    },
    modalView: {
      width: Percentages.hundred,
      backgroundColor: Color.black,
      borderTopStartRadius: Spacing.large3,
      borderTopEndRadius: Spacing.large3,
      shadowColor: Color.black,
      shadowOffset: {
        width: Dimension.xxxxSmall1,
        height: Spacing.small1,
      },
      shadowOpacity: Opacity.opacity2,
      shadowRadius: BorderRadius.small2,
      elevation: Height.height5,
      paddingBottom: Dimension.medium1,
      maxHeight: Percentages.percent90,
    },
    extraStyle: {
      marginBottom: Spacing.medium4,
      width: Percentages.percent80,
    },
    points: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
    },
    topTabText: {
      color: theme.colors.text,
      fontSize: FontSizes.fontLarge2,
      lineHeight: Spacing.xLarge3,
      fontFamily: Fonts.workSansMedium,
      fontWeight: FontWeight.medium,
    },
    topDisableTabText: {
      color: Color.aquaMarine1,
      fontSize: FontSizes.fontLarge2,
      lineHeight: Spacing.xLarge3,
      fontFamily: Fonts.workSansMedium,
      fontWeight: FontWeight.medium,
    },
    marginBottom8: {
      marginBottom: Spacing.small4,
    },
    marginTop16: {
      marginTop: Spacing.medium4,
    },
    marginTop24: {
      marginTop: Spacing.large3,
    },
    width80: {
      width: Percentages.percent80,
    },
    marginTop8: {
      marginTop: Spacing.small4,
    },
    marginTop4: {
      marginTop: Spacing.small2,
    },
    yelloCircle: {
      justifyContent: Alignment.center,
      alignItems: Alignment.center,
      backgroundColor: theme.colors.primary,
      width: Dimension.xSmall3,
      height: Dimension.xSmall3,
      borderRadius: Dimension.medium1 / 2,
    },
    editPencil: {
      justifyContent: Alignment.center,
      alignItems: Alignment.center,
      backgroundColor: Color.arcticLime,
      width: Dimension.xSmall3,
      height: Dimension.xSmall3,
      borderRadius: Dimension.xSmall3 / 2,
    },
    flex1: {
      flex: 1,
    },
    marginBottom40: {
      marginBottom: Spacing.xxLarge3,
    },
    loadingStyle: {
      flex: 1,
      justifyContent: Alignment.center,
      alignItems: Alignment.center,
      position: Position.absolute,
      top: Spacing.xxSmall,
      bottom: Spacing.xxSmall,
      left: Spacing.xxSmall,
      right: Spacing.xxSmall,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      zIndex: 1000,
    },
    dotSeperator: {
      backgroundColor: theme.colors.primary,
      height: Dimension.xxxSmall1,
      width: Dimension.xxxSmall1,
      borderRadius: Dimension.xxxSmall1,
      marginHorizontal: Spacing.small3,
    },
    whiteDotSeparator: {
      backgroundColor: Color.white,
    },
    safeAreaView: {
      flex: 1,
      backgroundColor: Color.black,
    },
    marginBottom24: {
      marginBottom: Spacing.large3,
    },
    safeareaViewStyle: {
      flex: Dimension.xxxxSmall2,
      backgroundColor: theme.colors.background,
    },
    indicatorOverlay: {
      backgroundColor: Color.transparent,
    },
    largePadding: {
      padding: Spacing.large3,
    },
    fullHeightModal: {
      height: Percentages.percent90,
    },
    listBottomView: {
      height: Dimension.xLarge2,
    },
    flexGrow: {
      flexGrow: Spacing.xSmall1,
    },
    shadow: {
      elevation: Elevation.elevation5,
      shadowColor: Color.dimGray,
      shadowOffset: {
        height: Height.height10,
        width: Width.width1,
      },
      shadowOpacity: Opacity.opacity3,
      shadowRadius: Radius.radius10,
    },
    modalStyle: { width: Percentages.hundred, alignSelf: Alignment.center },
    blurViewStyle: {
      position: Position.absolute,
      top: Spacing.xxSmall,
      left: Spacing.xxSmall,
      bottom: Spacing.xxSmall,
      right: Spacing.xxSmall,
    },
    headerContainer: {
      backgroundColor: theme.colors.background,
    },
    headerTitle: {
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontMedium1,
      color: theme.colors.textActive,
    },
    cardStyle: {
      backgroundColor: theme.colors.card,
      borderRadius: BorderRadius.medium2,
      padding: Spacing.medium4,
      width: HOME_CARD_WIDTH,
    },
    fullScreenCardStyle: {
      width: HOME_CARD_FULL_WIDTH,
    },
    cardBorder: {
      borderWidth: BorderWidth.small1,
      borderColor: theme.colors.borderLine,
      overflow: Overflow.HIDDEN,
    },
    bgBlack: {
      backgroundColor: Color.black,
    },
    paddingBottom64: {
      paddingBottom: Height.height64,
    },
    marginBottom64: {
      marginBottom: Height.height64,
    },
    backgroundColorJetBlack: {
      backgroundColor: theme.colors.safeAreaViewBackground,
    },
    backgroundColorChineseBlack: { backgroundColor: theme.colors.background },
    headingStyle: {
      fontSize: FontSizes.fontMedium3,
      fontFamily: Fonts.workSansSemiBold,
      lineHeight: Spacing.large3,
      marginBottom: Spacing.medium4,
    },
    divider: {
      height: Spacing.xSmall1,
      backgroundColor: Color.textLight,
      marginVertical: Spacing.small4,
    },
    marginBottom18: {
      marginBottom: Spacing.large1,
    },
    homeBannerAd: {
      marginHorizontal: Spacing.medium4,
      width: AdFullWidthWithPadding,
      height: calculateAdHeight(HomeAdDimention),
      borderRadius: Spacing.medium4,
      marginVertical: Spacing.small4,
    },
    newsStripAd: {
      alignSelf: Alignment.center,
      width: AdFullWidthWithPadding,
      height: calculateAdHeight(NewsAdDimention),
      borderRadius: BorderRadius.small4,
    },
  });
