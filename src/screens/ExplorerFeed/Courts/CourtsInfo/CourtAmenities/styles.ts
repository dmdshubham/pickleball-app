import {
  Alignment,
  FlexDirection,
  Fonts,
  FontSizes,
  Spacing,
} from '@constants/common';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  amenitiesData: {
    flexDirection: FlexDirection.row,
    marginVertical: Spacing.small4,
    alignItems: Alignment.center,
  },
  amenitiesContent: {
    marginLeft: Spacing.small4,
    fontSize: FontSizes.fontMedium1,
    fontFamily: Fonts.sfProRegular,
  },
});
