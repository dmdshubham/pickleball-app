import { StyleSheet } from 'react-native';
import {
  Color,
  Dimension,
  Percentages,
  FlexDirection,
  Alignment,
  Spacing,
  BorderRadius,
} from '@constants/common';

export const styles = StyleSheet.create({
  container: {
    height: Dimension.medium4,
    backgroundColor: Color.greyDark,
    width: Percentages.hundred,
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    paddingHorizontal: Spacing.large2,
  },
  backgrondColor:{
    backgroundColor: Color.onyx,
  },
  buttonContainer: {
    alignItems: Alignment.flex_end,
    flex: 0.1,
  },
  textWrapper: {
    alignItems: Alignment.center,
    flexDirection: FlexDirection.row,
    flex: Spacing.xSmall1,
  },
  eventCount: {
    height: Dimension.xxSmall3,
    width: Dimension.xxSmall3,
    borderRadius: Dimension.xxSmall3 / 2,
    backgroundColor: Color.arcticLime,
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
    marginLeft: Spacing.small3,
  },
  expandedContainer: {
    width: Percentages.hundred,
    paddingHorizontal: Spacing.large2,
    maxHeight: Dimension.dimension295,
  },
  eventCardStyle: {
    marginBottom: Dimension.xxxSmall3,
  },
  bottomSpacing: {
    marginBottom: Dimension.xxxSmall1,
  },
  cardListContainer: {
    paddingBottom: Spacing.medium1,
    paddingTop:Spacing.medium1
  },
});
