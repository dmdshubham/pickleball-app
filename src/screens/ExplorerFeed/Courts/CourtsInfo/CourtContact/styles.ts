import {
  Alignment,
  FlexDirection,
  Fonts,
  FontSizes,
  Spacing,
} from '@constants/common';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  contactRow: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    padding: Spacing.medium1,
  },
  contactContent: {
    marginLeft: Spacing.medium1,
    fontFamily: Fonts.sfProRegular,
    fontSize: FontSizes.fontMedium1,
  },
});
