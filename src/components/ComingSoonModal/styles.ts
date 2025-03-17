import { Alignment, BorderRadius, Color, Dimension, Fonts, FontSizes, Percentages, Spacing, windowWidth } from '@constants/common';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  modalContainer: {
    flex: Dimension.xxxxSmall2,
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
  },
  modalContent: {
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
    padding: Spacing.large2,
    backgroundColor: Color.black,
    borderRadius: BorderRadius.medium1,
    width: windowWidth * 0.8,
  },
  image: {
    width: 336,
    height: 464,
    marginBottom: Spacing.large2,
  },
  comingSoonText: {
    alignSelf: Alignment.flex_start,
    paddingHorizontal: Spacing.medium1,
    paddingVertical: Spacing.small5,
    fontSize: FontSizes.fontMedium3,
    fontFamily: Fonts.workSansSemiBold,
    marginBottom: Spacing.medium1,
    color: Color.white,
  },
  descriptionText: {
    fontSize: FontSizes.fontMedium1,
    marginBottom: Spacing.large2,
    color: Color.white,
    fontFamily: Fonts.sfProRegular,
  },
  closeButton: {
    width: Percentages.hundred
  },
});
