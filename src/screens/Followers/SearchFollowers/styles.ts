import { StyleSheet } from 'react-native';
import { Color, Spacing, FontSizes, Alignment, Fonts } from '@constants/common';

export const styles = StyleSheet.create({
  container: {
    backgroundColor: Color.chineseBlack,
    flex: Spacing.xSmall1,
    paddingHorizontal: Spacing.large2,
  },
  skipButton: {
    height: Spacing.large3,
    width: Spacing.xxxxLarge1,
    alignItems: Alignment.center,
    justifyContent: Alignment.center,
    alignSelf: Alignment.flex_end,
    marginBottom: Spacing.large3,
  },
  sectionTitle: {
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontMedium1,
    color: Color.white,
    marginHorizontal: Spacing.medium4,
    marginVertical: Spacing.medium4,
  },
  cardsContainer: {
    paddingLeft: Spacing.medium4,
    paddingRight: Spacing.small2,
    marginVertical: Spacing.medium1,
  },
  searchContainer: {
    paddingHorizontal: Spacing.large2,
  },
  sepreterView: {
    height: Spacing.xSmall1,
    backgroundColor: Color.dimGray,
    marginLeft: Spacing.xxxxLarge2,
  },
});
