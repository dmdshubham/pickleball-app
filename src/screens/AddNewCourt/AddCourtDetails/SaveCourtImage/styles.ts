import { Alignment, BorderRadius, Color, Dimension, FlexDirection, FontSizes, Percentages, Spacing } from '@constants/common';
import { StyleSheet } from 'react-native';

const HeightWidth = {
  height: 150,
  width:235,
  editIcon: 40
};

export const styles = StyleSheet.create({
  centeredView: {
    flex: Spacing.xSmall1,
    justifyContent: Alignment.flex_end,
    alignItems: Alignment.center,
    backgroundColor: 'rgba(103, 101, 109, 0.7)',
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
    height: HeightWidth.height,
    width: HeightWidth.width,
    borderRadius:BorderRadius.medium4,
    marginBottom: Spacing.xxxxLarge2
  },
  headingTxt: { 
    fontSize:FontSizes.fontLarge3, 
    textAlign: Alignment.center 
  }
});
