import { StyleSheet } from 'react-native';
import { Spacing, Color, Dimension } from '@constants/common';

export const styles = StyleSheet.create({
  container: {
    backgroundColor: Color.black,
    flex: Spacing.xSmall1,
    paddingHorizontal: Spacing.small3,
  },
  setLoc: {
    marginTop: Dimension.xxSmall3,
    marginBottom: Spacing.large2,
  },
  bottom80: {
    paddingBottom: Spacing.xxxxLarge3
  }
});
