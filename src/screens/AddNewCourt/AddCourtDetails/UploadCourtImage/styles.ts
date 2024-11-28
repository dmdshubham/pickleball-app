import { StyleSheet } from 'react-native';
import { Color, Percentages, Spacing } from '@constants/common';

export const HeightWidth = {
  imageHeight: Spacing.spacing156,
  imageWidth: Spacing.spacing235,
  editIcon: Spacing.xxLarge3,
};

export const styles = StyleSheet.create({
  container: {
    flexGrow: Spacing.xSmall1,
    paddingTop: Spacing.large3,
  },
  profileView: {
    height: HeightWidth.imageHeight,
    width: HeightWidth.imageWidth,
    borderRadius: Spacing.medium4,
    backgroundColor: Color.white,
  },
  profileEdit: {
    bottom: Spacing.xxLarge1,
    left: Spacing.spacing198,
  },
  imageStyle: {
    height: HeightWidth.imageHeight,
    width: HeightWidth.imageWidth,
    borderRadius: Spacing.medium4,
  },
});
