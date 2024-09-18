import { StyleSheet } from 'react-native';
import {
  Color,
  Spacing,
  BorderRadius,
  FlexDirection,
  windowWidth,
  Alignment,
} from '@constants/common';

export const styles = StyleSheet.create({
  purchaseCardMainView: {
    borderRadius: BorderRadius.medium4,
    marginHorizontal: Spacing.medium3,
    backgroundColor: Color.greyDark,
    flexDirection: FlexDirection.row,
    marginTop: Spacing.large2,
  },
  purchaseCardImgView: {
    backgroundColor: Color.white,
    width: windowWidth * 0.3,
    borderTopLeftRadius: BorderRadius.small4,
    borderBottomLeftRadius: BorderRadius.small4,
    justifyContent: Alignment.center
  },
  dealImg: {
    width: windowWidth * 0.3,
    height: windowWidth * 0.3,
    resizeMode: 'cover',
    
  },
  purchaseCardTextView: {
    backgroundColor: Color.greyDark,
    flex: Spacing.xSmall1,
    borderTopRightRadius: BorderRadius.small4,
    borderBottomRightRadius: BorderRadius.small4,
    padding: Spacing.large1,
  },
  discountView: {
    backgroundColor: Color.pink,
    borderRadius: BorderRadius.large2,
    paddingHorizontal: Spacing.medium3,
    paddingVertical: Spacing.small2,
    alignSelf: Alignment.flex_start,
    alignItems: Alignment.center,
  },
  discountText: {
    color: Color.black,
  },
  purchaseAmount: {
    color: Color.arcticLime,
    marginTop: Spacing.medium1,
  },
  purchaseItemName: {
    marginTop: Spacing.medium1,
  },
});
