import { Alignment, FlexDirection, Fonts, FontSizes, Spacing } from '@constants/common';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  listItem: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    marginVertical: Spacing.small3,
  },
  amenitiesListIconContainer: {
    justifyContent: Alignment.center,
  },
  itemText: {
    marginLeft: Spacing.medium1,
    justifyContent: Alignment.center,
    fontFamily: Fonts.sfProRegular,
    fontSize: FontSizes.fontMedium1,
  },
});
