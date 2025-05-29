import { Alignment, BorderRadius, BorderWidth, Color, FlexDirection, Fonts, FontSizes, FontWeight, Height, Spacing, Width } from '@constants/common';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {},
  header: {
    flexDirection: FlexDirection.row,
    justifyContent: Alignment.space_between ,
    alignItems: Alignment.center, 
  },
  headerText: {
    fontSize:FontSizes.fontMedium5,
    fontWeight:FontWeight.medium,
    color: Color.white,
  },
  checkboxContainer: {
    flexDirection: FlexDirection.row,
    alignItems:Alignment.center , 
    marginTop: Spacing.small4,
    justifyContent: Alignment.space_between ,
    height:Height.height33
  },
  checkboxLabel: {
    fontSize: Spacing.medium4,
    color: Color.white,
  },
  radioButton: {
    width: Width.width24,
    height:Height.height24,
    borderRadius: BorderRadius.extraLarge,
    borderWidth: BorderWidth.small1,
    justifyContent: Alignment.center ,
    alignItems: Alignment.center ,
  },
  radioButtonOuter: {
    width: Width.width24,
    height: Height.height24,
    borderRadius: BorderRadius.medium2,
    borderWidth: BorderWidth.borderWidth2,
    borderColor: Color.lightGrey,
    justifyContent: Alignment.center ,
    alignItems: Alignment.center ,
  },
  radioButtonInner: {
    width:Width.width10,
    height:Height.height10,
    borderRadius: BorderRadius.small3,
    backgroundColor: Color.arcticLime,
  },
   sectionBlockTitleText: {
      color: Color.white,
      fontWeight: FontWeight.medium,
      fontSize: FontSizes.fontMedium1,
      fontFamily: Fonts.workSansMedium,
      lineHeight: Spacing.large3,
    },
})