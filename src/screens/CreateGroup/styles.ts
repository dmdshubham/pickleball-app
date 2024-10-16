import {
  Alignment,
  Color,
  Dimension,
  FlexDirection,
  Percentages,
  Spacing,
  windowHeight,
} from '@constants/common';
import { rh, rw } from '@utils/commonUtils';
import { StyleSheet } from 'react-native';

export const createGroupStyles = StyleSheet.create({
  safeAreaContainer: {
    backgroundColor: Color.chineseBlack,
  },
  container: {
    flex: Spacing.xSmall1,
  },
  topContainer: {
    flex: 0.9,
  },
  bottomContainer: {
    flex: 0.1,
  },
  stepRowContainer: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    justifyContent: Alignment.space_between,
    paddingTop: rh(Spacing.small4),
    paddingHorizontal: rw(Spacing.large3),
  },
  stepperStyle: {
    width: Percentages.percent90,
  },
  chooseGroupText: {
    marginBottom: rh(Spacing.small2),
  },
  chooseGroupCourtText: {
    marginBottom: rh(Spacing.medium1),
  },
  subContainer: {
    flex: Spacing.xSmall1,
    marginTop: rh(Dimension.xxxSmall1),
    paddingHorizontal:rw(Spacing.large3)
  },
  listView: {
    paddingBottom: Dimension.xxSmall1,
    flex: Dimension.xxxxSmall2,
  },
  mapView: {
    height: windowHeight,
  },
  chooseCourtHeader: {
    paddingHorizontal: rw(Spacing.large3),
  },
  footerStyle: {
    backgroundColor: Color.transparent,
  },
  footerBg: {
    height: Spacing.xxxxLarge3,
    paddingHorizontal: rw(Spacing.large3),
  },
  customMap: {
    height: Spacing.xxSmall,
    flex: Spacing.xSmall1,
  },
  mapHeadingText: {
    textAlign: Alignment.center,
    marginBottom: rh(Spacing.small3),
  },
});
