import {
  Alignment,
  Color,
  FlexDirection,
  Percentages,
  Position,
  Spacing,
} from '@constants/common';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    marginHorizontal: Spacing.medium4,
    justifyContent: Alignment.space_between,
    flexDirection: FlexDirection.row,
    paddingVertical: Spacing.medium4,
    borderBottomWidth: 1,
    borderColor: Color.dimGray,
  },
  subContainer: {
    flexDirection: FlexDirection.row,
  },
  marginLeft16: { marginLeft: Spacing.medium4 },
  button: {
    position: Position.absolute,
    bottom: Spacing.large2,
    width: Percentages.percent90,
    alignSelf: Alignment.center,
  },
  viewContainer: { height: Percentages.hundred },
  subView: {
    flexGrow: Spacing.xSmall1,
    padding: Spacing.large3,
  },
});
