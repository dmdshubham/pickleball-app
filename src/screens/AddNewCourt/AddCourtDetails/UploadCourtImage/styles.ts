import { StyleSheet } from 'react-native';
import {
  Color,
  Percentages,
  Spacing
} from '@constants/common';

const HeightWidth = {
  profilePic: 216,
  editIcon: 40
};

export const styles = StyleSheet.create({
  container: {
    flexGrow: Spacing.xSmall1,
    paddingTop: Spacing.large3,
  },
  profileView: {
    height: HeightWidth.profilePic,
    width: HeightWidth.profilePic,
    borderRadius: HeightWidth.profilePic / 2,
    backgroundColor: Color.white
  },
  profileEdit: {
    bottom: Percentages.percent15,
    left: Percentages.percent65,
  },
  imageStyle: {
    height: HeightWidth.profilePic,
    width: HeightWidth.profilePic,
    borderRadius: HeightWidth.profilePic / 2
  },
})
