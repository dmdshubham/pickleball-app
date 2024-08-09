import { StyleSheet } from 'react-native';
import {
  Spacing,
  Color,
  FlexDirection,
  Alignment,
  BorderRadius,
  Dimension,
  BorderWidth
} from '@constants/common';

export const styles = StyleSheet.create({
  container: {
    backgroundColor: Color.greyDark,
    padding: Spacing.medium4,
    flexDirection: FlexDirection.row,
    justifyContent: Alignment.space_between,
    borderRadius: BorderRadius.medium4,
    paddingVertical: Spacing.large3,
    marginTop: Spacing.large1,
  },
  timerText: {
    marginTop: Spacing.medium1,
  },
  BtnView: {
    justifyContent: Alignment.flex_end,
    flexDirection: FlexDirection.row,
    flex: Spacing.xSmall1,
    alignItems: Alignment.flex_end
  },
  playBtn: {
    height: Dimension.medium1,
    width: Dimension.medium1,
    borderRadius: BorderRadius.large2,
    borderWidth: BorderWidth.small1,
    borderColor: Color.arcticLime,
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
    marginRight: Spacing.medium1
  },
  btnView: {
    flex: Spacing.xSmall1,
  }
});
