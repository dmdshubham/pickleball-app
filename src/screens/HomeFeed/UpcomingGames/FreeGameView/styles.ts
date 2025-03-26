import { Alignment, Color, Dimension, FlexDirection, Fonts, FontSizes, Height, Spacing } from '@constants/common';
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
  },
  inlineContainer: {
    flexDirection: 'row',
    alignItems: 'center', // Ensures vertical alignment
  },
  emoji: {
    fontSize: FontSizes.fontMedium5,
    marginTop: Spacing.small2,
  },
  subText: {
    fontSize: 14,
    fontFamily: Fonts.workSansMedium,
    lineHeight: 22,
    flexShrink: Dimension.xxxxSmall2,
    color: Color.white,
  },
  button: {
    paddingHorizontal: Spacing.medium2,
    marginLeft: Spacing.medium2,
  },
  iconContainer: {
    marginTop: 14,
    marginLeft: 36,
    alignItems: 'center',
    flexDirection: 'row',
    backgroundColor:'red'
  },
});
