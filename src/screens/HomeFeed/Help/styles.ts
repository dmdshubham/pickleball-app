import {
  Alignment,
  Color,
  Dimension,
  Height,
  Percentages,
  Spacing,
} from '@constants/common';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  safeArea: { flex: Dimension.xxxxSmall2, backgroundColor: Color.chineseBlack },
  container: { flex: 1, marginHorizontal: Spacing.large3 },
  crossIconStyle: { alignSelf: Alignment.flex_end, marginTop: Spacing.medium4 },
  marginBottom56: {
    marginBottom: Height.height56,
    width: Percentages.percent80,
  },
});
