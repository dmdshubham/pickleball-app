import { StyleSheet } from 'react-native';
import { Alignment, Color, Spacing } from '@constants/common';

export const styles = StyleSheet.create({
  container: {
    backgroundColor: Color.chineseBlack,
    flex: Spacing.xSmall1,
  },
  searchContainer: {
    paddingHorizontal: Spacing.large2,
  },
  sepreterView: {
    height: Spacing.xSmall1,
    backgroundColor: Color.dimGray,
    marginLeft: Spacing.xxxxLarge2,
  },
  alignCenter: {
    alignSelf: Alignment.center,
  },
});
