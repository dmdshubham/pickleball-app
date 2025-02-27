import { StyleSheet } from 'react-native';
import {
  Alignment,
  BorderRadius,
  BorderWidth,
  Color,
  Dimension,
  FlexDirection,
  Fonts,
  FontSizes,
  Spacing,
} from '@constants/common';

export const styles = StyleSheet.create({
  playerNumText: {
    color: Color.white,
    fontSize: FontSizes.fontMedium1,
    fontFamily: Fonts.workSansMedium,
    marginLeft: Spacing.medium1,
  },
  optOutText: {
    color: Color.arcticLime,
    fontSize: FontSizes.fontSmall4,
    fontFamily: Fonts.workSansMedium,
  },
  profileImageView: {
    height: Spacing.xLarge1,
    width: Spacing.xLarge1,
    borderRadius: BorderRadius.large50,
    borderWidth: BorderWidth.extraSmall1,
    borderColor: Color.white,
    marginLeft: Spacing.small4,
  },
  playerNameContainer: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
  },
  playerContainer: {
    flexDirection: FlexDirection.row,
    justifyContent: Alignment.space_between,
    alignItems: Alignment.center,
    paddingVertical: Spacing.medium3,
    paddingRight: Spacing.medium3,
    backgroundColor: Color.greyDark,
    borderRadius: BorderRadius.medium1,
    marginBottom: Spacing.medium1,
  },
  dragIconView: {
    width: Spacing.xLarge1,
    alignItems: Alignment.center,
    justifyContent: Alignment.center,
  },
  playerCount: {
    color: Color.white,
    fontSize: FontSizes.fontMedium1,
    fontFamily: Fonts.workSansMedium,
    marginLeft: Spacing.small4,
  },
});
