import { Alignment, Color, Spacing, BorderRadius } from '@constants/common';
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
});
