import { StyleSheet } from 'react-native';
import {
  Alignment,
  Color,
  Flex,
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
  },
});
