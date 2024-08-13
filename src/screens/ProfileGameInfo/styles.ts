import { Alignment, Color, Dimension, FlexDirection, Percentages, Spacing, windowWidth } from '@constants/common';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: Spacing.xSmall1,
    paddingHorizontal: Spacing.large3,
    backgroundColor: Color.black,
  },
  topView: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    paddingHorizontal: Spacing.large3,
    paddingVertical: Spacing.medium2,
  },
  stepperContainer: {
    width: windowWidth * 0.8,
  },
  scrollViewContent: {
    flexGrow: Spacing.xSmall1,
    paddingBottom: Dimension.xxxxLarge2,
  },
  subcontainer: {
    flexGrow: Spacing.xSmall1,
    marginVertical: Spacing.large1
  },
  sectionLabel: {
    marginTop: Spacing.large2,
  },
  row: {
    flexDirection: FlexDirection.row,
    justifyContent: 'space-between',
    marginBottom: Spacing.medium2,
  },
  singleButton: {
    marginBottom: Spacing.medium1,
  },
  rowButtons: {
    width: '48%',
    justifyContent: 'space-between',
  },
  textWrapper: {
    marginTop: Spacing.medium2, 
  },
  footerBg:{
    height: 100, 
    width: Percentages.hundred, 
    backgroundColor: Color.black
  }
});
