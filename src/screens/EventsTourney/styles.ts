import { StyleSheet } from 'react-native';
import {
  Color,
  Flex,
  ResizeMode,
  Spacing,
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
});
