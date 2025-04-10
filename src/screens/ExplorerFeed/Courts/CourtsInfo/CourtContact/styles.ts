import {
  Alignment,
  FlexDirection,
  Fonts,
  FontSizes,
  FontWeight,
  Spacing,
} from '@constants/common';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  contactRow: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
  },
  contactContent: {
    marginLeft: Spacing.medium1,
    fontFamily: Fonts.sfProSemibold,
    fontWeight:FontWeight.medium,
    fontSize: FontSizes.fontMedium1,
    lineHeight:Spacing.large3
  },
  container:{
    gap:Spacing.medium1
  }
});
