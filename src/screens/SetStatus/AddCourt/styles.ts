import { StyleSheet } from 'react-native';
import {
  Color,
  Spacing,
  Percentages,
  BorderRadius,
  Dimension,
  Thickness,
  Alignment,
  Position,
} from '@constants/common';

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
    borderRadius: BorderRadius.medium4,
    shadowColor: Color.black,
    shadowOffset: {
      width: Dimension.xxxxSmall1,
      height: Spacing.small1,
    },
    shadowOpacity: 0.6,
    shadowRadius: BorderRadius.small2,
    elevation: Thickness.large1,
    marginTop: Spacing.xxxLarge4,
    flex: Spacing.xSmall1,
  },
  flatlistStyle: {
    gap: Spacing.medium4,
  },
  listMainStyle: {
    marginTop: Spacing.large1,
    marginBottom: Spacing.xLarge2
  },
  textView: {
    padding: Spacing.large3,
    marginBottom: Dimension.xLarge4
  },
  textBottomSpace: {
    marginBottom: Spacing.large3
  },
  flatlistContainer:{
    paddingBottom: Spacing.spacing150
  },
  horizontalLine: {
    height: Dimension.xxxxSmall2,
    backgroundColor: Color.aquaMarine1,
    marginTop: Spacing.small4
  },
  topHeadingText: { 
    marginBottom: Spacing.large2 
  },
  sectionTitleView: { 
    marginBottom: Spacing.medium1, 
    marginTop: Spacing.large2, 
  },
  bottomSpace: {
    height: Dimension.xxxLarge1,
    backgroundColor: Color.black,
    position: Position.absolute,
    bottom: Percentages.zero,
    width: Percentages.percent110,
    paddingHorizontal: Spacing.large3
  },
  footerLoader: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,  // Adjust padding as needed
  },
  footerText: {
    fontSize: 16,
    color: Color.dimGray,  // Change this to any color you prefer
    marginTop: 5,  // Add some space between spinner and text
  },
});
