import { StyleSheet } from 'react-native';
import { Spacing, Color, Position, Dimension, BorderRadius, Height } from '../../constants/common';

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
});
