import { StyleSheet } from 'react-native';
import {
  Color,
  Spacing,
  BorderRadius,
  windowWidth,
  Alignment,
  Height,
  ResizeMode,
} from '@constants/common';

export const styles = StyleSheet.create({
  purchaseCardMainView: {
    borderRadius: BorderRadius.medium4,
    marginHorizontal: Spacing.large3,
    backgroundColor: Color.chineseBlack,
  },
  purchaseCardImgView: {
    backgroundColor: Color.white,
    width: windowWidth - Spacing.xxxLarge3,
    borderTopLeftRadius: BorderRadius.medium4,
    borderTopRightRadius: BorderRadius.medium4,
    alignItems: Alignment.center,
  },
  dealImg: {
    width: windowWidth - Spacing.xxxLarge3,
    height: Height.height314 ,
    resizeMode: ResizeMode.contain,
  },
  purchaseCardTextView: {
    backgroundColor: Color.chineseBlack,
    flex: Spacing.xSmall1,
    borderBottomLeftRadius: BorderRadius.medium4,
    borderBottomRightRadius: BorderRadius.medium4,
    padding: Spacing.medium2,
  },
  discountView: {
    backgroundColor: Color.iris,
    borderRadius: BorderRadius.large2,
    paddingHorizontal: Spacing.medium2,
    paddingVertical: Spacing.small2,
    alignSelf: Alignment.flex_start,
    marginTop: Spacing.medium2,
  },
  discountText: {
    color: Color.white,
  },
  purchaseItemName: {
    marginTop: Spacing.medium2,
  },
});
