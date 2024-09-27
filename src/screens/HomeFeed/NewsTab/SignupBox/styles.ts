import { StyleSheet } from 'react-native';
import {
  Color,
  Spacing,
  BorderRadius,
} from '@constants/common';

export const styles = StyleSheet.create({
  signupBoxView: {
    backgroundColor: Color.greyDark,
    padding: Spacing.medium1,
    borderRadius: BorderRadius.medium4,
    marginHorizontal: Spacing.medium2,
    marginBottom: Spacing.medium4,
  },
  textStyle: {
    marginBottom: Spacing.medium3,
  },
});
