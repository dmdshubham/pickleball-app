import { StyleSheet } from 'react-native';
import {
  Alignment,
  Color,
  Percentages,
  Position,
  Spacing,
  Width,
  windowWidth,
} from '@constants/common';

export const HeightWidth = {
  imageHeight: Spacing.spacing156,
  imageWidth: windowWidth- Spacing.xxxLarge3,
  editIcon: Spacing.xxLarge3,
};

export const styles = StyleSheet.create({
  container: {
    flexGrow: Spacing.xSmall1,
  },
  profileView: {
    height: HeightWidth.imageHeight,
    width: HeightWidth.imageWidth,
    borderRadius: Spacing.medium4,
    backgroundColor: Color.white,
  },
  profileEdit: {
    position: Position.absolute,
    bottom: Spacing.xxSmall,
    right: Spacing.xxSmall,
  },
  imageStyle: {
    height: HeightWidth.imageHeight,
    width: HeightWidth.imageWidth,
    borderRadius: Spacing.medium4,
  },
  profileImageContainer: {
    alignSelf: Alignment.flex_start,
  },
});
