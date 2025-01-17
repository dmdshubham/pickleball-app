import {
  Alignment,
  Color,
  FlexDirection,
  Fonts,
  FontSizes,
  Percentages,
  Position,
  Spacing,
} from '@constants/common';
import { isiOS } from '@constants/platform';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  modalView: {
    backgroundColor: Color.black,
    paddingVertical: Spacing.large3,
    paddingHorizontal: Spacing.medium4,
    borderRadius: Spacing.medium4,
    marginBottom: Spacing.large3,
  },
  courtTxt: {
    color: Color.white,
    fontSize: FontSizes.fontMedium5,
    fontFamily: Fonts.workSansMedium,
    lineHeight: Spacing.large3,
    marginTop: Spacing.medium4,
  },
  modalUpperView: {
    width: Percentages.percent85,
    position: Position.absolute,
    alignSelf: Alignment.center,
    bottom: isiOS ? Spacing.large4 : Spacing.xxxxLarge2,
  },
  courtListView: {
    flexDirection: FlexDirection.row,
    width: Percentages.percent80,
    marginTop: Spacing.small2,
  },
  courtFavHeading: {
    height: Spacing.medium2,
    width: Spacing.medium2,
    borderRadius: Spacing.small3,
    backgroundColor: Color.arcticLime,
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
    marginLeft: Spacing.small1,
    marginRight: Spacing.small1,
    marginTop: Spacing.small1,
  },
  margin10: {
    marginVertical: Spacing.medium1
  }
});
