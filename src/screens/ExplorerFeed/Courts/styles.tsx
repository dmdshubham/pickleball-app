import { StyleSheet } from 'react-native';
import { Alignment, Color, FlexDirection, Spacing } from '@constants/common';

export const styles = StyleSheet.create({
  container: {
    backgroundColor: Color.black,
    flexGrow: 1,
  },
  flexGrow: {
    flexGrow: 1,
  },
  hrFlex: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    paddingHorizontal: Spacing.large3
  },
});
