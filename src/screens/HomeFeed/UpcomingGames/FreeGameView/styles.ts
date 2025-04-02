import {
  Alignment,
  Color,
  Dimension,
  FlexDirection,
  Fonts,
  FontSizes,
  Height,
  IconSize,
  Spacing,
} from '@constants/common';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Spacing.medium4,
    paddingVertical: Spacing.small4,
  },
  text: {
    fontSize: FontSizes.fontMedium3,
    fontFamily: Fonts.workSansSemiBold,
    lineHeight: Height.height24,
    color: Color.white,
  },
  row: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    flexWrap: FlexDirection.wrap,
    justifyContent: Alignment.center,
  },
  textContainer: {
    flex: Dimension.xxxxSmall2,
    alignItems: Alignment.flex_start,
    flexDirection: FlexDirection.row,
  },
  inlineContainer: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
  },
  emoji: {
    fontSize: FontSizes.fontMedium5,
    marginTop: Spacing.small2,
  },
  subText: {
    fontSize: FontSizes.fontSmall4,
    fontFamily: Fonts.workSansMedium,
    lineHeight: Height.height24,
    flexShrink: Dimension.xxxxSmall2,
    color: Color.white,
  },
  button: {
    paddingHorizontal: Spacing.medium2,
    marginLeft: Spacing.medium2,
  },
  pingpongimg: {
    height: IconSize.large4,
    width: IconSize.large4,
    marginTop: -Spacing.small5 
  },
});
