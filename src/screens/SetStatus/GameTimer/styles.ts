import { StyleSheet } from 'react-native';
import {
  Spacing,
  Color,
  FlexDirection,
  Alignment,
  Percentages,
  BorderRadius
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
    width: Percentages.percent45
  }
});
