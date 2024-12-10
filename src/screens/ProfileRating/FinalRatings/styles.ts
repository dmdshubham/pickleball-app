import { StyleSheet } from 'react-native';
import {
  Alignment,
  Color,
  Dimension,
  Percentages,
  Spacing,
} from '../../../constants/common';

export const styles = StyleSheet.create({
  container: {
    flex: Spacing.xSmall1,
    backgroundColor: Color.black,
  },
  subContainer: {
    flex: Dimension.xxxxSmall2
  },
  scrollViewContent: {
    flexGrow: Spacing.xSmall1,
    paddingBottom: Spacing.large2,
    paddingHorizontal: Spacing.large3
  },
  padding24: {
    paddingHorizontal: Spacing.large3,
  },
  footerBg: {
    height: Dimension.xxxLarge1,
    width: Percentages.hundred,
    backgroundColor: Color.black,
  },
  disconnectDupr: {
    justifyContent: Alignment.center, 
    alignItems: Alignment.center, 
    paddingBottom: Spacing.large2,
    backgroundColor: Color.black,
  },
});