import { StyleSheet } from 'react-native';
import {
  Alignment,
  BorderWidth,
  Color,
  Dimension,
  FlexDirection,
  Fonts,
  FontSizes,
  Height,
  Spacing,
} from '@constants/common';

export const styles = StyleSheet.create({
  safeAreaStyle: {
    backgroundColor: Color.black,
    flexGrow: 1,
  },
  container: {
    marginHorizontal: Spacing.large3,
    marginTop: Spacing.large3,
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
  },
  userImageUrl: {
    height: Dimension.xLarge3,
    width: Dimension.xLarge3,
    borderRadius: Dimension.xLarge3 / 2,
  },
  btnStyle: {
    height: Spacing.xLarge2,
    width: Spacing.spacing100,
  },
  textStyle: {
    color: Color.white,
    fontSize: Spacing.medium4,
    fontFamily: Fonts.workSansMedium,
    lineHeight: Spacing.large3,
  },
  marginLeft16: { marginLeft: Spacing.medium4 },

  locStyle: {
    fontFamily: Fonts.interRegular,
    fontSize: FontSizes.fontSmall4,
    color: Color.white,
    lineHeight: Height.height20,
  },
  imageView: {
    height: Dimension.xLarge3,
    width: Dimension.xLarge3,
    borderWidth: BorderWidth.small1,
    borderColor: Color.white,
    borderRadius: Dimension.xLarge3 / 2,
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
  },
  btnContainer: { flexDirection: FlexDirection.row },
});
