import { StyleSheet } from 'react-native';
import {
  Alignment,
  Color,
  Dimension,
  FlexDirection,
  Spacing,
  windowHeight,
} from '@constants/common';
import { rh } from '@utils/commonUtils';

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
    height: windowHeight,
    paddingHorizontal: Spacing.large3,
    paddingBottom: Dimension.xxSmall1,
    flex: Dimension.xxxxSmall2,
  },
  mapView: {
    flex: Dimension.xxxxSmall2,
    flexGrow: Dimension.xxxxSmall2,
  },
  noCourtsView: {
    marginHorizontal: Spacing.large3,
  },
  listFooterStyle: {
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
    paddingVertical: Spacing.medium1,
    marginBottom: rh(Spacing.large2),
  },
  noLocationContainer: {
    marginBottom: Spacing.xxLarge3,
    justifyContent: Alignment.center,
  },
  fullFlex: {
    flex: Dimension.xxxxSmall2,
  },
  TextRowWrapper:{
    flexDirection:FlexDirection.row
  }
});
