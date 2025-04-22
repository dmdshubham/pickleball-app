import { StyleSheet } from 'react-native';
import {
  Alignment,
  BorderRadius,
  BorderWidth,
  Color,
  Dimension,
  Flex,
  FlexDirection,
  FontWeight,
  Percentages,
  Position,
  Radius,
  Spacing,
} from '@constants/common';
import { Overflow } from '@enums/ENUM';
import { rw } from '@utils/commonUtils';

export const scanQRStyles = StyleSheet.create({
  headerContainer: {
    backgroundColor: Color.chineseBlack,
    paddingHorizontal: rw(Spacing.medium4),
    paddingVertical: rw(Spacing.large3),
    borderTopLeftRadius: BorderRadius.large2,
    borderTopRightRadius: BorderRadius.large2,
    flexDirection: FlexDirection.row,
    justifyContent: Alignment.space_between,
  },
  bottomSheetContainer: {
    paddingHorizontal: Spacing.xxSmall,
    overflow: Overflow.HIDDEN,
    height: Percentages.percent92,
  },
  titleTextStyle: {
    width: Percentages.percent80,
    fontWeight: FontWeight.semiBold
  },
  closeButtonStyle: {
    padding: rw(Spacing.small1),
    alignSelf: Alignment.flex_start,
  },
  scannerContainer: {
    flex: Flex.flex1,
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
  },
  bottomDescriptionText: {
    flex: Flex.flexPoint2,
    alignItems: Alignment.center,
  },
  scanCameraStyle: {
    height: rw(Dimension.dimension230),
    width: rw(Dimension.dimension230),
  },
  alignTheCodeText: {
    marginTop: rw(Spacing.small4),
  },
  overlayContainer: {
    position: Position.absolute,
    height: rw(Dimension.dimension260),
    width: rw(Dimension.dimension260),
  },
  corner: {
    position: Position.absolute,
    height: rw(Dimension.xSmall4),
    width: rw(Dimension.xSmall4),
    borderColor: Color.arcticLime,
    borderWidth: BorderWidth.small2,
  },
  topLeft: {
    top: Spacing.xxSmall,
    left: Spacing.xxSmall,
    borderTopLeftRadius: Radius.radius20,
    borderRightWidth: BorderWidth.extraSmall,
    borderBottomWidth: BorderWidth.extraSmall,
  },
  topRight: {
    top: Spacing.xxSmall,
    right: Spacing.xxSmall,
    borderTopRightRadius: Radius.radius20,
    borderLeftWidth: BorderWidth.extraSmall,
    borderBottomWidth: BorderWidth.extraSmall,
  },
  bottomLeft: {
    bottom: Spacing.xxSmall,
    left: Spacing.xxSmall,
    borderBottomLeftRadius: Radius.radius20,
    borderTopWidth: BorderWidth.extraSmall,
    borderRightWidth: BorderWidth.extraSmall,
  },
  bottomRight: {
    bottom: Spacing.xxSmall,
    right: Spacing.xxSmall,
    borderBottomRightRadius: Radius.radius20,
    borderTopWidth: BorderWidth.extraSmall,
    borderLeftWidth: BorderWidth.extraSmall,
  },
});
