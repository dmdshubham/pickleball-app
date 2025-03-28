import { StyleSheet } from 'react-native';
import {
  Spacing,
  Color,
  BorderWidth,
  FontSizes,
  Fonts,
  BorderRadius,
  Alignment,
  FontWeight,
  FlexDirection,
  windowWidth,
} from '../../constants/common';

export const styles = StyleSheet.create({
  titleViewStyle: {
    backgroundColor: Color.arcticLime,
    marginTop: Spacing.medium1,
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
  },
  mainTopBarItemStyle: {
    marginTop: Spacing.large3,
  },
  topTabItemStyle: {
    marginRight: Spacing.large3,
  },
  selectedPurpleBg: {
    backgroundColor: Color.iris,
    borderWidth: BorderWidth.extraSmall,
    borderRadius: BorderRadius.large5,
    paddingHorizontal: Spacing.medium4,
    marginRight: Spacing.small4,
  },
  selectedBlackBg: {
    backgroundColor: Color.black,
    borderWidth: BorderWidth.small1,
    borderColor: Color.arcticLime,
    borderRadius: BorderRadius.large5,
    paddingHorizontal: Spacing.medium4,
    marginRight: Spacing.small4,
  },
  topTabText: {
    color: Color.white,
    fontSize: FontSizes.fontSmall4,
    lineHeight: Spacing.xLarge3,
    fontFamily: Fonts.workSansMedium,
  },
  topDisableTabText: {
    color: Color.white,
    fontSize: FontSizes.fontSmall4,
    lineHeight: Spacing.xLarge3,
    fontFamily: Fonts.workSansMedium,
  },
  tabView: { flex: 0.5, alignSelf: Alignment.center },
  textStyle: {
    textAlign: Alignment.center,
    paddingVertical: Spacing.small2,
  },
  justifyCenter: { justifyContent: Alignment.center },
  newCourtButtonText: {
    fontSize: FontSizes.fontLarge2,
  },
  restingTxt: {
    height: Spacing.medium2,
    marginBottom: Spacing.spacing3,
    fontWeight: FontWeight.bold,
    color: Color.white,
  },
  marginRight5: {
    marginRight: Spacing.small5,
  },
  alignment: {
    flexDirection: FlexDirection.row,
    justifyContent: Alignment.center,
  },
  paddleContainer: {
    width: windowWidth / 3 - Spacing.large3,
    alignItems: Alignment.center,
  },
  marginTop7: { top: Spacing.spacing7 },
});
