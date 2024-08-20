import {
  Alignment,
  Color,
  Height,
  Percentages,
  Spacing,
} from '@constants/common';
import { StyleSheet } from 'react-native';

const HeightWidth = {
  profilePic: 156,
  editIcon: 32,
};

export const styles = StyleSheet.create({
  container: { flex: 1, marginHorizontal: Spacing.large3 },
  imageView: {
    alignItems: Alignment.flex_start,
  },
  profileView: {
    alignSelf: Alignment.center,
    height: HeightWidth.profilePic,
    width: HeightWidth.profilePic,
    borderRadius: HeightWidth.profilePic / 2,
    backgroundColor: Color.white,
  },
  marginTop48: {
    marginTop: Spacing.xxxLarge3,
  },
  profileEdit: {
    bottom: Percentages.percent15,
    left: Percentages.percent65,
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
    backgroundColor: Color.arcticLime,
    width: HeightWidth.editIcon,
    height: HeightWidth.editIcon,
    borderRadius: HeightWidth.editIcon / 2,
  },
  imageStyle: {
    height: HeightWidth.profilePic,
    width: HeightWidth.profilePic,
    borderRadius: HeightWidth.profilePic / 2,
  },
  marginBottom90: { marginBottom: 90 },
});
