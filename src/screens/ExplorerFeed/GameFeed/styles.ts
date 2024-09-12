import { StyleSheet } from 'react-native';
import { Spacing, Color, Dimension, } from '../../../constants/common';

export const styles = StyleSheet.create({
  container: {
    paddingTop: Spacing.large3,
    backgroundColor:Color.black,
    flex: Dimension.xxxxSmall2,
  },
  listView: {
    paddingHorizontal: Spacing.large3,
  },
  gamesNearByTitleStyle:{
    marginVertical: Spacing.large3
  },
  flatlistStyle: {
    gap: Spacing.medium4,
  },
});
