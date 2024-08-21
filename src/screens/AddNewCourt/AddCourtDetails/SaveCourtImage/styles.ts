import { Alignment, Color, Dimension, FlexDirection, Percentages, Spacing } from '@constants/common';
import { StyleSheet } from 'react-native';

const HeightWidth = {
  profilePic: 216,
  editIcon: 40
};

export const styles = StyleSheet.create({
  centeredView: {
    flex: Spacing.xSmall1,
    justifyContent: Alignment.flex_end,
    alignItems: Alignment.center,
    opacity: 0.85,
    backgroundColor: Color.dimGray,
  },
  modalView: {
    width: Percentages.hundred,
    backgroundColor: Color.black,
    borderTopStartRadius: Spacing.large3,
    borderTopEndRadius: Spacing.large3,
    padding: Spacing.large3,
    shadowColor: Color.black,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: Spacing.small2,
    elevation: 5,
    alignItems: Alignment.center
  },
  uploadImages: {
    flexDirection: FlexDirection.row,
    justifyContent: Alignment.space_between,
    marginBottom: Spacing.large3
  },
  imageStyle: {
    height: HeightWidth.profilePic,
    width: HeightWidth.profilePic,
    borderRadius: HeightWidth.profilePic / 2,
    marginBottom: Dimension.xxxLarge1
  },
  headingTxt: { 
    textAlign: Alignment.center 
  }
});
