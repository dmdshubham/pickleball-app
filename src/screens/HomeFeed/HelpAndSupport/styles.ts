import { Alignment, Color, FlexDirection, Spacing } from '@constants/common';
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
});
