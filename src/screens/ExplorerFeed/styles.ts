import { StyleSheet } from 'react-native';
import { Spacing, Color, Position, Dimension, BorderRadius, Height, FontSizes, FlexDirection, Alignment } from '../../constants/common';

export const styles = StyleSheet.create({
  container: {
    backgroundColor: Color.black,
    flexGrow: 1,
  },
  headerContainer: {
    paddingHorizontal: Spacing.large3,
    paddingTop: Spacing.large3,
    paddingBottom: Spacing.small4,
    height: Height.height70,
    zIndex: 1,
  },
  tabContainer: {
    paddingHorizontal: Spacing.large3,
  },
  suggestionsContainer: {
    position: Position.absolute,
    left: Dimension.xxxxSmall1,
    right: Dimension.xxxxSmall1,
    top: Dimension.xxSmall1,
    borderRadius: BorderRadius.medium2,
    zIndex: 1,
    marginHorizontal: Spacing.large3,
  },
  searchContainer: {
    paddingHorizontal: Spacing.large2,
  },
  currentLocationContainer: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    marginTop: Spacing.small4,
    marginHorizontal: -Spacing.medium2
  },
  currentLocationText: {
    marginLeft: Spacing.small4,
    fontSize: FontSizes.fontMedium1,
    color: Color.white,
  },
  marginBottom16: {
    marginBottom: -16
  },
  marginRight10: {
    marginRight: Spacing.medium1
  },
});
