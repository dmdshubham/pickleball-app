import {
  Alignment,
  Color,
  FlexDirection,
  Height,
  Percentages,
  Position,
  Spacing,
} from '@constants/common';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    height: Percentages.hundred,
  },
  subContainer: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    alignContent: Alignment.center,
  },
  txtStyle: { paddingBottom: Spacing.medium1, marginLeft: Spacing.small4 },
  dividerLine: {
    height: Height.height1,
    backgroundColor: Color.tabUnselected,
    width: Percentages.hundred,
    marginVertical: Spacing.large3,
  },
  btnStyle: {
    position: Position.absolute,
    bottom: Spacing.large2,
    width: Percentages.percent90,
    alignSelf: Alignment.center,
  },
});
