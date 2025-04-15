import { StyleSheet } from 'react-native';
import {
  Alignment,
  Color,
  Flex,
  FlexDirection,
  Fonts,
  FontSizes,
  ResizeMode,
  Spacing,
  windowHeight,
  windowWidth,
} from '@constants/common';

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
    marginBottom: Spacing.large3,
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    alignSelf: Alignment.flex_end,
    marginTop: Spacing.medium1,
  },
  bannerTitleStyle: {
    marginTop: Spacing.xxSmall,
    marginBottom: Spacing.xxSmall,
    marginRight: Spacing.small3,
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
