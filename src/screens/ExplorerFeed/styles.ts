import { StyleSheet } from 'react-native';
import { Spacing, Color, } from '../../constants/common';

export const styles = StyleSheet.create({
  container: {
    backgroundColor: Color.black,
    flexGrow: 1
  },
  headerContainer: {
    paddingHorizontal: Spacing.large3,
    paddingTop: Spacing.large3,
  },
  gamesNearByTitleStyle:{
    marginTop: Spacing.large2
  }
});
