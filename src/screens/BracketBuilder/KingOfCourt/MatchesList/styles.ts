import { StyleSheet } from 'react-native';
import {
  Alignment,
  BorderWidth,
  Color,
  FlexDirection,
  Fonts,
  FontSizes,
  Spacing,
} from '@constants/common';
import { rh, rw } from '@utils/commonUtils';

export const styles = StyleSheet.create({
  remainMatch: {
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontMedium1,
    color: Color.white,
  },
  container: {
    flex: Spacing.xSmall1,
    paddingHorizontal: rw(Spacing.large3),
    marginTop: rh(Spacing.small2),
  },
  startMatchContainer: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    justifyContent: Alignment.space_between,
  },
  startOverContainer: {
    borderWidth: BorderWidth.small1,
    borderColor: Color.arcticLime,
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    paddingHorizontal: Spacing.medium3,
    borderRadius: Spacing.large3,
    paddingVertical: Spacing.small2,
  },
  refreshIconView: {
    marginLeft: Spacing.small4,
  },
  list: {
    paddingVertical: Spacing.medium4,
    marginTop: Spacing.xLarge2,
  },
  roundsView: {
    marginRight: Spacing.large2,
  },
  roundsRow: {
    flexDirection: FlexDirection.row,
    marginTop: Spacing.xLarge2,
  },
  roundText: {
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontMedium3,
  },
  roundInactive: {
    color: Color.aquaMarine1,
  },
  roundActive: {
    color: Color.white,
  },
  bottomBorder: {
    borderWidth: BorderWidth.extraSmall2,
    borderColor: Color.aquaMarine1,
    marginTop: Spacing.medium1,
  },
  backRoundButton: {
    alignSelf: Alignment.flex_end,
    marginTop: Spacing.large2,
  },
});
