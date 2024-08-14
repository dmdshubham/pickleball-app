import { StyleSheet } from 'react-native';
import {
  Alignment, 
  BorderRadius, 
  Color, 
  Dimension, 
  FlexDirection,
  Fonts,
  FontSizes,
  Percentages, 
  Position, 
  Spacing
} from '@constants/common';

const HeightWidth = {
  profilePic: 216,
  editIcon: 40
};

export const styles = StyleSheet.create({
  container: {
    flexGrow: Spacing.xSmall1,
  },
  locView: {
    backgroundColor: Color.greyDark,
    padding: Spacing.medium2,
    borderRadius: BorderRadius.medium4,
    flexDirection: FlexDirection.row,
  },
  locText: {
    fontFamily: Fonts.sfProRegular,
    fontSize: FontSizes.fontMedium1,
    flex: Spacing.xSmall1,
    marginHorizontal: Spacing.medium1,
  },
  imageView: {
    alignItems: Alignment.flex_start,
  }
});
