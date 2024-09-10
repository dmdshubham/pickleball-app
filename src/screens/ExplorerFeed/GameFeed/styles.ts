import { StyleSheet } from 'react-native';
import { Spacing, Color, } from '../../../constants/common';

export const styles = StyleSheet.create({
  container: {
    paddingVertical: Spacing.large3,
    backgroundColor:Color.black,
  },
  gamesNearByTitleStyle:{
    marginVertical: Spacing.large3
  },
  flatlistStyle: {
    gap: Spacing.medium4,
  },
});
