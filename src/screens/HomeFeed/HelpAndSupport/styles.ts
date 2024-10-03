import {
  Alignment,
  Color,
  Dimension,
  FlexDirection,
  Percentages,
  Position,
  Spacing,
} from '@constants/common';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  mainContainer: {
    marginHorizontal: Spacing.large3,
    marginVertical: Spacing.medium4,
  },
  container: {
    justifyContent: Alignment.space_between,
    flexDirection: FlexDirection.row,
    paddingVertical: Spacing.small4,
  },
  subContainer: {
    flexDirection: FlexDirection.row,
  },
  marginLeft16: { marginLeft: Spacing.medium4 },
  marginBottom24: { marginBottom: Spacing.large3 },
  listView: {
    borderBottomWidth: 1,
    borderColor: Color.tabUnselected,
    paddingBottom: Spacing.medium4,
  },
  saveStyle: {
    position: Position.absolute,
    bottom: Dimension.xxSmall3,
    width: Percentages.percent90,
    alignSelf: Alignment.center,
    backgroundColor: Color.black,
  },
});
