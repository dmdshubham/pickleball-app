import { Alignment, BorderRadius, Color, Dimension, FlexDirection, Height, Opacity, Percentages, Position, Spacing, Width, windowHeight } from '@constants/common';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    height: Percentages.percent85
  },
  mapView: { 
    flex: Dimension.xxxxSmall2
  },
  fullScreenMapStyle:{
    height: Percentages.hundred
  },
  courtNameText:{
    width: Percentages.percent80
  },
  opensText: { 
    marginTop: Spacing.medium2,
  },
  payText: {
    marginTop: Spacing.small1,
  },
  bottomsheetView: {
    height: windowHeight / 3.5, 
  },
  bottomsheetHeading: {
    flexDirection: FlexDirection.row, 
    justifyContent: Alignment.space_between
  },
  locationButton: {
    position: Position.absolute,
    top: Spacing.large2,
    right: Spacing.large2,
    backgroundColor: Color.white,
    borderRadius: BorderRadius.large4,
    padding: Spacing.medium1,
    shadowColor: Color.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: Opacity.opacity8,
    elevation: 5,
  },
  plusButton: {
    position: Position.absolute,
    bottom: Spacing.large2,
    right: Height.height50,
    backgroundColor: Color.black,
    borderRadius: BorderRadius.extraLarge,
    padding: Spacing.medium1,
    shadowColor: Color.black,
    shadowOffset: { width: Width.width0, height: Height.height2 },
    shadowOpacity: Opacity.opacity8,
    elevation: 5,
    borderWidth:2.4,
    borderColor:Color.arcticLime 
  },
  modalColor:{
    backgroundColor:Color.transparent
  },
  resetMargin:{ marginHorizontal: Spacing.xxSmall }

});
