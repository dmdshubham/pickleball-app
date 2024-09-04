import {
  BorderRadius,
  Color,
  Fonts,
  FontSizes,
  Percentages,
  Spacing,
  windowHeight,
} from '@constants/common';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    padding: Spacing.large3,
    marginTop: windowHeight / 6,
  },
  bottomCardWidht: {
    width: Percentages.percent70,
  },
  verticalSpacing:{
    marginVertical: Spacing.large3
  },
  bottomCard: {
    backgroundColor: Color.black,
    padding: Spacing.large3,
    borderRadius: BorderRadius.medium4,
    marginTop: Spacing.large3,
  },
  duprSuccessText: {
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontLarge6,
  },
  continueNote: {
    fontFamily: Fonts.sfProRegular,
    fontSize: FontSizes.fontMedium1,
    marginTop: Spacing.small4,
  },
});
