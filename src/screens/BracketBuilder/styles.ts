import { Alignment, Color, Spacing } from '@constants/common';
import { rh } from '@utils/commonUtils';
import { StyleSheet } from 'react-native';

export const bracketBuilderStyles = StyleSheet.create({
  safeArea: {
    backgroundColor: Color.chineseBlack,
  },
  featureIsNextUpContainer: {
    alignItems: Alignment.center,
    justifyContent: Alignment.center,
    flex: Spacing.xSmall1,
  },
  featureText: {
    marginBottom: rh(Spacing.medium1),
    paddingVertical: Spacing.large3,
  },
  descriptionText: {
    padding: Spacing.large3,
    backgroundColor: Color.greyDark,
    borderRadius: Spacing.medium4,
    marginTop: Spacing.medium3,
  },
});
