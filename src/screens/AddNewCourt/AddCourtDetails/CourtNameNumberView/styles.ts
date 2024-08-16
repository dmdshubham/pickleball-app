import { StyleSheet } from 'react-native';
import {
  BorderWidth, 
  Color, 
  Fonts,
  FontSizes,
  Spacing
} from '@constants/common';

export const styles = StyleSheet.create({
  courtName: {
    fontFamily: Fonts.sfProRegular,
    fontSize: FontSizes.fontMedium1,
  },
  courtNameInput:{
    borderBottomColor: Color.dimGray,
    borderBottomWidth: BorderWidth.small1,
    paddingVertical: Spacing.medium1,
    fontSize: FontSizes.fontLarge2,
    marginBottom: Spacing.large3,
  },
});
