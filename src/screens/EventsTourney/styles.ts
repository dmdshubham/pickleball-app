import { StyleSheet } from 'react-native';
import {
  Alignment,
  BorderRadius,
  Color,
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

export const EventTourneyStyles = StyleSheet.create({
  container: {
    flex: Flex.flex1,
    backgroundColor: Color.chineseBlack,
  },
  innerView: {
    backgroundColor: Color.jetBlack,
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
    backgroundColor: Color.transparentLightBlack,
    height: windowHeight - Spacing.spacing200,
  },
  bottomSpace: {
    marginBottom: Spacing.medium4,
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    justifyContent: Alignment.space_between,
    height: Height.height56,
    paddingHorizontal: Spacing.large3,
    alignSelf: Alignment.stretch,
    marginTop: Spacing.medium4,
    borderRadius: BorderRadius.medium1,
    overflow: Overflow.HIDDEN,
  },
  noSpace: {
    marginTop: Spacing.xxSmall,
    marginBottom: Spacing.medium1,
    marginHorizontal: Spacing.medium4,
  },
  noSpaceDeals: {
    marginTop: Spacing.medium4,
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
    color: Color.white,
    marginLeft: Spacing.large2,
  },
  headerContainer: {
    backgroundColor: Color.chineseBlack,
  },
  noMarginLeft: {
    marginLeft: Spacing.xxSmall,
  },
  smallMarginLeft: {
    marginLeft: Spacing.small5,
  },
});
