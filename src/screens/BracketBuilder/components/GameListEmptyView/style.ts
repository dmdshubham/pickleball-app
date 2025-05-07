import {
  Color,
  Radius,
  Spacing
} from '@constants/common';

import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: Color.greyDark,
    borderRadius: Radius.radius10,
    padding: Spacing.medium4,
  },
});