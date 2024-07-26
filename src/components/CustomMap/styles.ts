import { Alignment, Dimension, FlexDirection, Percentages, Spacing, windowHeight } from '@constants/common';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  mapView: { 
    flex: Dimension.xxxxSmall2
  },
  courtNameText:{
    width: Percentages.percent80
  },
  opensText: { 
    marginTop: Spacing.medium2,
    lineHeight: 16,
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
