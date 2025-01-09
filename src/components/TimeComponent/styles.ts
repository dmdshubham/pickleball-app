import { StyleSheet } from 'react-native';
import {
  Alignment,
  BorderWidth,
  Color,
  FlexDirection,
  Percentages,
  Spacing,
} from '@constants/common';

export const styles = StyleSheet.create({
  monthSubContainer: {
    flexDirection: FlexDirection.column,
    justifyContent: Alignment.center,
    width: Percentages.hundred,
  },
  dateTextContainer: {
    paddingVertical: Spacing.medium1,
    marginBottom: Spacing.medium1,
    borderBottomWidth: BorderWidth.borderWidth2,
    borderColor: Color.borderColor,
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    justifyContent: Alignment.space_between,
    width: 'auto',
  },
  rowCenter: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
  },
});
