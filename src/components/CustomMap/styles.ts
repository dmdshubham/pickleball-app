import { Alignment, Dimension, FlexDirection, Percentages, Spacing, windowHeight } from '@constants/common';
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
  }
});
