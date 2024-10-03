import { StyleSheet } from 'react-native';
import {
  Spacing,
  Color,
  Dimension,
  FlexDirection,
  Alignment,
  Percentages,
} from '@constants/common';

export const styles = StyleSheet.create({
  container: {
    paddingTop: Spacing.large3,
    backgroundColor: Color.black,
    flex: Dimension.xxxxSmall2,
  },
  listView: {
    paddingHorizontal: Spacing.large3,
  },
  hrFlex: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    marginBottom: Spacing.large3,
  },
  flatlistStyle: {
    gap: Spacing.medium4,
    height: Percentages.hundred,
  },
  marginLeft: { marginLeft: Spacing.medium2 },
});
