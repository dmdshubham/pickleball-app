import {
  Alignment,
  Color,
  Height,
  Percentages,
  Position,
  Spacing,
  windowHeight,
} from '@constants/common';
import { isiOS } from '@constants/platform';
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
    height: HeightWidth.profilePic,
    width: HeightWidth.profilePic,
    borderRadius: HeightWidth.profilePic / 2,
    backgroundColor: Color.white,
  },
  marginTop48: {
    marginTop: Spacing.xxxLarge3,
  },
  profileEdit: {
    bottom: Percentages.percent20,
    left: Percentages.percent60,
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
  marginTop24: { marginTop: Spacing.large3 },
  saveStyle: {
    position: Position.absolute,
    bottom: isiOS ? windowHeight / 4.5 : windowHeight / 30,
    width: Percentages.percent90,
    alignSelf: Alignment.center,
  },
  marginBottom24: { marginBottom: Spacing.large3 },
  mapContainer: {
    height: windowHeight / 3,
  },
  paddingBottom150: { paddingBottom: 150 },
});
