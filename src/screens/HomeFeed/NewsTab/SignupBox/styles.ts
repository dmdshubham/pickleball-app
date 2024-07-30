import { StyleSheet } from 'react-native';
import {
  Color,
  Spacing,
  BorderRadius,
  windowHeight,
} from '@constants/common';

export const styles = StyleSheet.create({
  signupBoxView: {
    height: windowHeight * 0.13,
    backgroundColor: Color.greyDark,
    padding: Spacing.medium1,
    borderRadius: BorderRadius.medium4,
    marginHorizontal: Spacing.medium2,
    marginTop: Spacing.large2,
  },
  textStyle: {
    marginBottom: Spacing.medium3,
  },
});
