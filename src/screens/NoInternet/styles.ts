import {
  Alignment,
  BorderRadius,
  Color,
  Fonts,
  FontWeight,
  Percentages,
  Position,
  Spacing,
} from '@constants/common';
import { StyleSheet } from 'react-native';

export const noInternetStyles = StyleSheet.create({
  container: { flex: Spacing.xSmall1, position: Position.absolute },
  modalContainer: {
    backgroundColor: Color.chineseBlack,
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
    paddingHorizontal: Spacing.medium3,
    paddingVertical: Spacing.large2,
    borderRadius: BorderRadius.small3,
    width: Percentages.percent90,
  },
  modalWrapper: {
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
    flex: Spacing.xSmall1,
    backgroundColor: Color.transparentBlack80Percent,
  },
  detailText: {
    textAlign: Alignment.center,
    marginTop: Spacing.medium1,
    fontWeight:FontWeight.medium
  },
  tryAgainButton: {
    width: Percentages.percent75,
    alignSelf: Alignment.center,
    backgroundColor: Color.arcticLime,
    marginTop: Spacing.medium4,
  },
  buttonTitle: {
    fontFamily: Fonts.workSansMedium,
    fontWeight:FontWeight.medium
  },
  titleText:{
    fontWeight:FontWeight.medium
  }
});
