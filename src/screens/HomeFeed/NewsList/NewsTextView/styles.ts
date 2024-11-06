import { StyleSheet } from 'react-native';
import {
  Spacing,
  BorderRadius,
  Alignment,
  windowWidth,
  Color,
} from '@constants/common';

export const styles = StyleSheet.create({
  container: {
    alignSelf: Alignment.center,
    borderRadius: BorderRadius.medium4,
    overflow:'hidden',
    marginBottom: Spacing.large2,
  },
  descriptionView: {
    backgroundColor: Color.greyDark,
    paddingHorizontal: Spacing.large2,
    paddingVertical: Spacing.medium4
  },
  textView: {
    backgroundColor: Color.purpleBlue,
    width: windowWidth * 0.9,
    alignSelf: Alignment.center,
    padding: Spacing.large2,
  },
  description: {
    marginTop: Spacing.medium2
  },
});
