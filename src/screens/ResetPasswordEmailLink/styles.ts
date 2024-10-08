import { Alignment, Color, Fonts, FontSizes, Spacing } from '@constants/common';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flexGrow: Spacing.xSmall1,
    padding: Spacing.large3,
    justifyContent: Alignment.flex_end,
  },
  footer: {
    marginTop: Spacing.large3,
    alignItems: Alignment.center,
    paddingBottom: Spacing.large3,
  },
  spaceStyle: {
    marginTop: Spacing.large3,
    marginBottom: Spacing.xxSmall,
  },
  contentSpace: {
    marginTop: Spacing.small4,
    marginBottom: Spacing.xxSmall,
  },
  doThisLater: {
    fontFamily: Fonts.sfProRegular,
    fontSize: FontSizes.fontSmall2,
    color: Color.arcticLime,
  },
  emailExample: {
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontMedium3,
    color: Color.white,
    lineHeight: Spacing.large3,
  },
});
