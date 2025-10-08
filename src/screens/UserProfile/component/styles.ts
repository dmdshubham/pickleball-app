import { StyleSheet } from 'react-native';
import {
  Alignment,
  BorderRadius,
  BorderWidth,
  Color,
  CountInt,
  Dimension,
  Flex,
  FlexDirection,
  Fonts,
  FontSizes,
  Height,
  PaddleSize,
  Percentages,
  Position,
  Spacing,
  windowHeight,
  windowWidth,
} from '@constants/common';
import { Overflow } from '@enums/ENUM';
import { DarkTheme, LightTheme } from '@styles/theme/theme';

export const createStyles = (theme: typeof DarkTheme | typeof LightTheme) =>
  StyleSheet.create({
    bottomsheetView: {
      marginTop: Spacing.large3,
      marginBottom: Spacing.xxxLarge4,
    },
    closeIcon: {
      alignItems: Alignment.flex_end,
      position: Position.absolute,
      right: Spacing.xxSmall,
      padding: Spacing.small2,
    },
    editSubText: {
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontMedium1,
      color: theme.colors.textActive,
    },
    option: {
      marginHorizontal: Spacing.large3,
    },
    editPhotoView: {
      paddingVertical: Spacing.medium1,
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
    },
    alertText: {
      color: theme.colors.textActive,
      fontFamily: Fonts.workSansSemiBold,
      fontSize: FontSizes.fontMedium3,
      lineHeight: Spacing.large3,
    },
    alertSubText: {
      color: theme.colors.textActive,
      fontFamily: Fonts.workSansRegular,
      fontSize: FontSizes.fontMedium1,
      lineHeight: Spacing.large3,
    },
    overlay: {
      flex: Dimension.xxxxSmall2,
      backgroundColor: theme?.dark
        ? theme.colors.popupBgColor
        : Color.transparentBG,
      justifyContent: Alignment.center,
    },
    bottomSheet: {
      backgroundColor: theme.colors.background,
      borderRadius: BorderRadius.large2,
      padding: Spacing.large3,
      width: Percentages.percent85,
      alignSelf: Alignment.center,
    },
    btnLogin: {
      marginTop: Spacing.medium4,
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_between,
    },
    spacing16: {
      marginRight: Spacing.medium4,
    },
    reportDescriptionText: {
      fontFamily: Fonts.interRegular,
      fontSize: FontSizes.fontSmall4,
      lineHeight: Spacing.large2,
      marginTop: Spacing.medium2,
      marginBottom: Spacing.large3,
    },
    reasonContainer: {
      backgroundColor: Color.greyDark,
      borderRadius: BorderRadius.medium4,
      padding: Spacing.medium4,
      marginVertical: Spacing.small4,
      borderWidth: BorderWidth.small1,
    },
    selectedReasonContainer: {
      backgroundColor: Color.greyDark,
      borderRadius: BorderRadius.medium4,
      padding: Spacing.medium4,
      marginVertical: Spacing.small4,
      borderWidth: BorderWidth.small1,
      borderColor: Color.arcticLime,
    },
    resonText: {
      color: Color.white,
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontMedium5,
      lineHeight: Spacing.large3,
    },
    innerInputStyle: {
      marginTop: Spacing.medium1,
    },
    parentInputStyle: {
      marginTop: Spacing.large2,
    },
    reportSuccessView: {
      alignSelf: Alignment.center,
      marginBottom: Spacing.large2,
    },
    emptyStateText: {
      color: Color.white,
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontMedium1,
      lineHeight: Spacing.large3,
    },
    emptyStateIcon: {
      alignSelf: Alignment.center,
      marginTop: Spacing.large3,
    },
    followerContainer: {
      flexDirection: FlexDirection.row,
      justifyContent: Alignment.space_around,
      marginTop: Spacing.large2,
    },
    followerBoxView: {
      alignItems: Alignment.center,
      backgroundColor: Color.greyDark,
      paddingVertical: Spacing.medium3,
      borderRadius: Spacing.medium4,
      paddingHorizontal: Dimension.xxSmall3,
    },
    followerNumber: {
      fontFamily: Fonts.workSansMedium,
      color: Color.white,
      fontSize: FontSizes.fontLarge2,
    },
    followerLabel: {
      fontFamily: Fonts.workSansMedium,
      color: Color.white,
      fontSize: FontSizes.fontSmall4,
      marginTop: Spacing.small3,
    },

    paddleContainer: {
      backgroundColor: Color.greyDark,
      borderRadius: BorderRadius.medium4,
      justifyContent: Alignment.center,
      alignItems: Alignment.center,
      flex: Dimension.xxxxSmall2,
    },
    listContainer: {
      marginTop: Spacing.large3,
      gap: Spacing.large3,
      paddingHorizontal: Spacing.large3,
    },
    columnView: {
      gap: Spacing.medium4,
    },
    locationView: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      justifyContent: Alignment.center,
      marginVertical: Spacing.medium2,
    },
    address: {
      marginLeft: Spacing.small2,
      maxWidth: Dimension.xxxxLarge2,
    },
    paddleIcon: {
      height: PaddleSize,
      width: PaddleSize,
    },
    listItemContainer: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      paddingHorizontal: Spacing.medium4,
      paddingVertical: Spacing.medium2,
    },
    listItemName: {
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontMedium1,
      color: Color.white,
      flex: Spacing.xSmall1,
      marginLeft: Spacing.medium2,
    },
    initialsCircle: {
      width: Spacing.xxLarge3,
      height: Spacing.xxLarge3,
      borderRadius: BorderRadius.large4,
      backgroundColor: Color.white,
      alignItems: Alignment.center,
      justifyContent: Alignment.center,
    },
    followButtonText: {
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontMedium1,
      color: Color.chineseBlack,
    },
    followButton: {
      backgroundColor: Color.arcticLime,
      paddingVertical: Spacing.small3,
      borderRadius: BorderRadius.large2,
      alignItems: Alignment.center,
      borderWidth: BorderWidth.small1,
      width: windowWidth * 0.34,
    },
    followingSuggetionButton: {
      backgroundColor: Color.transparent,
      borderWidth: BorderWidth.small1,
      borderColor: Color.arcticLime,
      width: windowWidth * 0.34,
    },
    followingSuggestionButtonText: {
      fontFamily: Fonts.workSansMedium,
      fontSize: FontSizes.fontMedium1,
      color: Color.white,
    },
    container: {
      marginHorizontal: Spacing.medium4,
      marginTop: Spacing.large3,
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
    },
    userImageUrl: {
      height: Dimension.xLarge63,
      width: Dimension.xLarge63,
      borderRadius: Dimension.xLarge3 / 2,
    },
    btnStyle: {
      height: Spacing.xLarge2,
      width: Percentages.percent43,
    },
    textStyle: {
      color: theme.colors.textActive,
      fontSize: Spacing.medium4,
      fontFamily: Fonts.workSansMedium,
      lineHeight: Spacing.large3,
    },
    marginLeft16: { marginLeft: Spacing.medium4 },

    locStyle: {
      fontFamily: Fonts.interRegular,
      fontSize: FontSizes.fontSmall4,
      color: theme.colors.textActive,
      lineHeight: Height.height20,
    },
    imageView: {
      height: Dimension.xLarge3,
      width: Dimension.xLarge3,
      borderWidth: BorderWidth.small1,
      borderColor: theme.colors.borderWhite,
      borderRadius: Dimension.xLarge3 / 2,
      justifyContent: Alignment.center,
      alignItems: Alignment.center,
    },
    btnContainer: { flexDirection: FlexDirection.row },
    shareContainer: {
      marginHorizontal: Spacing.medium4,
      backgroundColor: theme.colors.background,
      borderRadius: Spacing.medium4,
      padding: Spacing.large3,
    },
    shareInnerView: { borderBottomWidth: Spacing.xxSmall },
    userItem: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
    },
    avatar: {
      width: Height.height40,
      height: Height.height40,
      borderRadius: Height.height20,
      marginRight: Spacing.medium2,
    },
    name: {
      color: theme.colors.textActive,
      fontSize: Spacing.medium4,
      fontFamily: Fonts.workSansMedium,
      lineHeight: Spacing.large3,
    },
    defaultImage: {
      alignItems: Alignment.center,
      justifyContent: Alignment.center,
      borderRadius: Dimension.xSmall4 / 2,
      height: Dimension.xSmall4,
      width: Dimension.xSmall4,
      backgroundColor: Color.lightGrey,
    },

    imageWrapper: {
      borderWidth: BorderWidth.extraSmall1,
      borderColor: theme.colors.borderWhite,
      overflow: Overflow.HIDDEN,
      marginRight: Spacing.medium4,
    },
    sheetStyle: {
      backgroundColor: Color.textLight,
      paddingTop: Spacing.medium2,
      paddingHorizontal: CountInt.count0,
    },
    popupImageContainer: {
      flex: Flex.flex1,
      justifyContent: Alignment.center,
      alignItems: Alignment.center,
    },
    popupImageWrapper: {
      width: windowWidth - Spacing.medium1,
      borderRadius: windowWidth / CountInt.count2,
      aspectRatio: CountInt.count1,
      overflow: 'hidden',
      backgroundColor: Color.chineseSilver,
    },
    image: {
      width: Percentages.hundred,
      height: Percentages.hundred,
    },
    popupImageCloseIcon: {
      position: Position.absolute,
      top: Spacing.xxxxLarge2,
      right: Spacing.large2,
      zIndex: Spacing.xSmall1,
    },
    headingView: {
      alignSelf: Alignment.flex_end,
      paddingRight: Spacing.medium2,
      paddingBottom: Spacing.medium2,
    },
    mainView: { backgroundColor: Color.white, padding: Spacing.large3 },
    LineContainer: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center,
      marginVertical: Spacing.medium1,
    },
    LineView: {
      flex: Flex.flex1,
      height: StyleSheet.hairlineWidth,
      backgroundColor: theme.colors.scheduleSeparator,
    },
    LineText: {
      marginHorizontal: Spacing.medium1,
      color: theme.colors.dimGray,
      fontFamily: Fonts.interRegular,
      fontSize: FontSizes.fontSmall4,
      lineHeight: Height.height20,
    },
  });
