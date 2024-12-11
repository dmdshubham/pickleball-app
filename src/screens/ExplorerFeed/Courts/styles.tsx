import { StyleSheet } from 'react-native';
import {
  Alignment,
  Color,
  Dimension,
  FlexDirection,
  Spacing,
  windowHeight,
} from '@constants/common';

export const styles = StyleSheet.create({
  container: {
    backgroundColor: Color.black,
    flexGrow: 1,
    paddingTop: Spacing.large3,
  },
  flexGrow: {
    flexGrow: 1,
  },
  hrFlex: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    paddingHorizontal: Spacing.large3,
    justifyContent: Alignment.space_between,
  },
  subContainer: {
    marginTop: Spacing.large3,
    flex: Dimension.xxxxSmall2,
  },
  listView: {
    paddingHorizontal: Spacing.large3,
    paddingBottom: Dimension.xxSmall1,
    flex: Dimension.xxxxSmall2,
  },
  mapView: {
    height: windowHeight,
  },
  noCourtsView: {
    marginHorizontal: Spacing.large3,
  },
});
