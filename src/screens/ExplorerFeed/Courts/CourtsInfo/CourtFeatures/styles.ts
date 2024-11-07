import { Alignment, FlexDirection, Fonts, FontSizes, Height, Spacing, Width } from '@constants/common';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  listItem: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    marginVertical: Spacing.small3,
  },
  surfaceListIcon: {
    height:Height.height20,
    width:Width.width20
  },
  itemText: {
    marginLeft: Spacing.medium1,
    justifyContent: Alignment.center,
    fontFamily: Fonts.sfProRegular,
    fontSize: FontSizes.fontMedium1,
  },
});
