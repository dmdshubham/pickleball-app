import { Alignment, BorderRadius, Color, Dimension, FlexDirection, Opacity, Percentages, Position, Spacing, windowHeight } from '@constants/common';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    height: Percentages.percent80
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
    height: windowHeight / 5, 
    padding: Spacing.large1 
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
});
