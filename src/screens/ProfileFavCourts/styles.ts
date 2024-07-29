import { Color, Dimension, FlexDirection, Percentages, Spacing } from '@constants/common';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: { 
    flex: Dimension.xxxxSmall2, 
    backgroundColor: Color.black
  },
  topViewContainer: {
    paddingHorizontal: Spacing.large3,
    paddingTop: Spacing.xxxLarge4
  },
  flatListContainer:{
    marginTop: Spacing.large3, 
    flex: Dimension.xxxxSmall2
  },
  viewPadding:{
    paddingHorizontal: Spacing.large3,
    paddingBottom: Dimension.xxxxLarge2
  },
  footerContainer:{
    backgroundColor: Color.black, 
    padding: Spacing.xLarge2, 
    height: Dimension.xxxxLarge2 
  },
  cardTextItem:{
    flexDirection: FlexDirection.row, 
    justifyContent: 'space-between'
  },
  opensText: { 
    marginTop: Spacing.medium2 
  },
  courtNameText:{
    width: Percentages.percent80
  },
  mapView:{
    flex: Dimension.xxxxSmall2,
  },
  textBottomSpace: {
    marginBottom: Spacing.large3
  }
});
