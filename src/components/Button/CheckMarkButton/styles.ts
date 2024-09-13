import {
  Alignment,
  BorderRadius,
  BorderWidth,
  Color,
  Dimension,
  FlexDirection,
  Percentages,
  Position,
  Spacing,
} from '@constants/common';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  button: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    justifyContent: Alignment.space_between,
    backgroundColor: Color.black,
    borderWidth: BorderWidth.small1,
    borderColor: Color.white,
    borderRadius: BorderRadius.large4,
    height: Dimension.medium2,
    paddingHorizontal: Spacing.medium4,
  },
  buttonSelected: {
    backgroundColor: Color.iris,
    borderColor: Color.iris,
  },
  textWithIcon: {
    flexDirection: FlexDirection.row,
    justifyContent: Alignment.space_between,
    width: Percentages.hundred,
    alignItems: Alignment.center,
  },
  queIconContainer: {
    backgroundColor: Color.arcticLime,
    width: Dimension.xSmall1,
    height: Dimension.xSmall1,
    borderRadius: BorderRadius.medium4,
    alignItems: Alignment.center,
    justifyContent: Alignment.center,
    marginLeft: Spacing.small4,
  },
  queIconContainerSelected: {
    backgroundColor: Color.white,
  },
  checkContainer: {
    width: Dimension.xSmall1,
    height: Dimension.xSmall1,
    borderRadius: BorderRadius.medium2,
    borderWidth: BorderWidth.small1,
    borderColor: Color.white,
    alignItems: Alignment.center,
    justifyContent: Alignment.center,
  },
  checkContainerSelected: {
    backgroundColor: Color.black,
    borderWidth: BorderWidth.extraSmall,
  },
  tooltipWrapper: {
    position: Position.absolute,
  },
  tooltipContent: {
    backgroundColor: Color.greyDark,
    borderColor: Color.white,
    borderWidth: BorderWidth.small1,
    borderRadius: BorderRadius.small4,
  },
  tooltipArrow: {
    borderTopColor: Color.white,
    borderLeftColor: Color.transparent,
    borderRightColor: Color.transparent,
  },
});
