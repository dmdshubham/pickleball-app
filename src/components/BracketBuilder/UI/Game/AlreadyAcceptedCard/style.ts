import { StyleSheet } from 'react-native';
import {
  Color,
  Spacing,
  BorderRadius,
  FlexDirection,
  Alignment,
  Dimension,
} from '@constants/common';

export const styles = StyleSheet.create({
  container: {
    borderRadius: BorderRadius.medium4,
    marginHorizontal: Spacing.medium4,
    marginBottom: Spacing.medium4,
    paddingHorizontal: Spacing.large2,
    paddingVertical: Spacing.medium3,
    backgroundColor: Color.greyDark,
  },
  topContainer: {
    flexDirection: FlexDirection.row,
    justifyContent: Alignment.space_between,
    alignItems: Alignment.center,
  },
  timeView: {
    flexDirection: FlexDirection.row,
  },
  rowView: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    marginTop: Spacing.small4
  },
  marginTop: {
    marginTop: Spacing.medium2
  },
  subContainer: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    justifyContent: Alignment.space_between,
  },
  textStyle: {
    marginLeft: Spacing.small2,
  },
  gameTitleStyle: {
    marginLeft: Spacing.small4,
    marginRight:Spacing.small4,
  },
  iconContainer: {
    height: Dimension.xSmall1,
    width: Dimension.xSmall1,
    borderRadius: BorderRadius.medium2,
    alignItems: Alignment.center,
    justifyContent: Alignment.center,
    padding: Spacing.small2,
  },
});
