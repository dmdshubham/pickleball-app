import {
  Alignment,
  Color,
  FlexDirection,
  Spacing,
  BorderRadius,
  Dimension,
  BorderWidth,
  windowWidth,
} from '@constants/common';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flexDirection: FlexDirection.row,
    backgroundColor: Color.black,
    alignItems: Alignment.center,
    paddingHorizontal: Spacing.large3,
    paddingVertical: Spacing.medium1,
    marginTop: Spacing.xxLarge3,
  },
  availabilityTxt: {
    color: Color.black,
  },
  leftIconImg: {
    height: Spacing.xxLarge1,
    width: Spacing.xxLarge1,
    backgroundColor: Color.arcticLime,
    borderRadius: BorderRadius.large1,
    alignItems: Alignment.center,
    justifyContent: Alignment.center,
  },
  centerView: {
    marginLeft: Spacing.large2,
    flex: Dimension.xxxxSmall2,
  },
  availabilityView: {
    paddingVertical: Spacing.small2,
    width: windowWidth / 3.2,
    backgroundColor: Color.arcticLime,
    borderRadius: BorderRadius.small2,
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    justifyContent: Alignment.space_around,
    marginTop: Spacing.small2,
  },
  bellIconView: {
    height: Spacing.xxLarge1,
    width: Spacing.xxLarge1,
    backgroundColor: Color.black,
    borderRadius: BorderRadius.large1,
    marginRight: Spacing.medium1,
    borderWidth: BorderWidth.small1,
    borderColor: Color.arcticLime,
    alignItems: Alignment.center,
    justifyContent: Alignment.center,
  },
  userImgView: {
    height: Spacing.xxLarge1,
    width: Spacing.xxLarge1,
    backgroundColor: Color.lightGrey,
    borderRadius: BorderRadius.large1,
    borderWidth: BorderWidth.small1,
    borderColor: Color.white,
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
  },
  horizontalLine: {
    backgroundColor: Color.lightGrey,
    height: Dimension.xxxxSmall2,
  },
  userImageUrl: {
    height: Spacing.xLarge4,
    width: Spacing.xLarge4,
    borderRadius: Spacing.xLarge4 / 2,
  },
});
