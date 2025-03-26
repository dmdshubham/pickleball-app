import {
  Alignment,
  Color,
  Spacing,
  BorderRadius,
  FontWeight,
} from '@constants/common';
import { isiOS } from '@constants/platform';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  leftIconImg: {
    height: Spacing.large2,
    width: Spacing.large2,
    backgroundColor: Color.arcticLime,
    borderRadius: BorderRadius.large1,
    alignItems: Alignment.center,
    justifyContent: Alignment.center,
    top: Spacing.spacing7,
  },
  restingTxt: {
    height: Spacing.medium2,
    marginBottom: isiOS ? Spacing.spacing3 : Spacing.small5,
    fontWeight: FontWeight.heavy,
    color: Color.white,
    textAlign: Alignment.center,
  },
});
