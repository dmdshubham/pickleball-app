import { BorderRadius, Color, Dimension, FlexDirection, Height, Spacing, Width } from '@constants/common';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flexDirection: FlexDirection.row,
    marginBottom: Spacing.medium1,
    marginLeft: Spacing.medium4,
  },
  line: {
    width: Width.width20,
    height: Height.height2,
    borderRadius: BorderRadius.small4,
    marginHorizontal: Spacing.small2,
    backgroundColor: Color.aquaMarine1 ,
  },
});
