import {
  Alignment,
  Color,
  Dimension,
  FlexDirection,
  Fonts,
  FontSizes,
  Height,
  Percentages,
  Spacing,
  windowHeight,
} from '@constants/common';
import { isiOS } from '@constants/platform';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: Dimension.xxxxSmall2,
    justifyContent: Alignment.flex_end,
    marginBottom: isiOS ? windowHeight * 0.12 : windowHeight * 0.16,
  },
  modalView: {
    width: Percentages.percent85,
    backgroundColor: Color.black,
    alignSelf: Alignment.center,
    paddingVertical: Spacing.large3,
    paddingHorizontal: Spacing.large2,
    borderRadius: Spacing.medium4,
  },
  inviteName: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
  },
  name: {
    marginTop: Spacing.xxSmall,
    marginLeft: Spacing.small4,
  },
  listContainer: {
    marginTop: Spacing.medium2,
    maxHeight: Height.height150,
  },
  invitedLable: {
    color: Color.white,
    fontSize: FontSizes.fontMedium1,
    fontFamily: Fonts.workSansMedium,
    marginTop: Spacing.medium1,
  },
  secondModalView: {
    width: Percentages.percent85,
    backgroundColor: Color.black,
    alignSelf: Alignment.center,
    marginTop: Spacing.large3,
    paddingVertical: Spacing.large3,
    paddingHorizontal: Spacing.large2,
    borderRadius: Spacing.medium4,
  },
  inviteLinkText: {
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontMedium1,
    color: Color.white,
    lineHeight: Spacing.large3,
  },
  btnLogin: {
    flexDirection: FlexDirection.row,
    justifyContent: Alignment.space_between,
    marginVertical: Spacing.medium4,
  },
  spacing16: {
    marginRight: Spacing.medium4,
  },
  spacingBtns: {
    marginTop: Spacing.medium4,
    marginBottom: Spacing.xxSmall,
  },
  exploreButton: {
    borderColor: Color.arcticLime,
    justifyContent: Alignment.space_between,
    paddingHorizontal: Spacing.large2,
  },
});
