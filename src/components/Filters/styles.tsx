import { StyleSheet } from 'react-native';
import {
  Color,
  Spacing,
  Percentages,
  BorderRadius,
  FlexDirection,
  Alignment,
  Dimension,
  FontWeight,
  FontSizes,
  BorderWidth,
  Height,
  Fonts,
} from '@constants/common';
import { rw } from '@utils/commonUtils';

export const styles = StyleSheet.create({
  modalView: {
    width: Percentages.hundred,
    backgroundColor: Color.black,
    borderTopStartRadius: Spacing.large3,
    borderTopEndRadius: Spacing.large3,
    shadowColor: Color.black,
    shadowOffset: {
      width: Dimension.xxxxSmall1,
      height: Spacing.small1,
    },
    shadowOpacity: 0.6,
    shadowRadius: BorderRadius.small2,
    elevation: 5,
    maxHeight: Percentages.percent90,
  },
  topHeadingView: {
    backgroundColor: Color.greyDark,
    borderTopStartRadius: Spacing.large3,
    borderTopEndRadius: Spacing.large3,
    flexDirection: FlexDirection.row,
    padding: Spacing.large3,
  },
  headingTitleView: {
    flexDirection: FlexDirection.row,
    flex: Spacing.xSmall1,
    alignItems: Alignment.center,
  },
  closeImgStyle: {
    width: Dimension.xSmall2,
    alignItems: Alignment.center,
    justifyContent: Alignment.center,
    backgroundColor: Color.arcticLime,
    height: Dimension.xSmall2,
    borderRadius: Dimension.xxxSmall4,
  },
  countStyle: {
    color: Color.arcticLime,
    marginTop: Spacing.small2,
    marginLeft: Spacing.medium4,
  },
  flatlistStyle: {
    gap: Spacing.medium4,
  },
  listMainStyle: {
    marginHorizontal: Spacing.medium4,
    marginTop: Spacing.large3,
  },
  clearFiltersWrapper: {
    flexDirection: FlexDirection.row,
    width: Percentages.percent80,
    justifyContent: Alignment.space_between,
    alignItems: Alignment.center,
  },
  optionWrapper: {
    borderRadius: Spacing.large3,
    borderWidth: 1,
    paddingHorizontal: Spacing.large2,
    paddingVertical: Spacing.small3,
    marginHorizontal: Spacing.small1,
    marginVertical: Spacing.small4,
  },
  optionText: {
    color: Color.white,
    fontWeight: FontWeight.medium,
    fontSize: FontSizes.fontLarge2,
  },
  sectionBlockWrapper: {
    paddingHorizontal: Spacing.large3,
  },
  sectionBlock: {
    marginTop: Spacing.large3,
  },
  sectionBlockTitle: {
    paddingBottom: Spacing.medium2,
  },
  sectionBlockTitleText: {
    color: Color.white,
    fontWeight: FontWeight.medium,
    fontSize: FontSizes.fontMedium1,
    fontFamily: Fonts.workSansMedium,
    lineHeight: Spacing.large3,
  },
  sectionBlockContent: {
    flexDirection: FlexDirection.row,
    flexWrap: 'wrap',
  },
  skillContainer: {
    marginTop: Spacing.medium2,
  },
  levelContainer: {
    padding: Spacing.medium4,
    backgroundColor: Color.greyDark,
    borderRadius: BorderRadius.medium4,
    marginVertical: Spacing.medium4,
  },
  toggleContainer: {
    flexDirection: FlexDirection.row,
    justifyContent: Alignment.space_between,
  },
  inputContainer: {
    flexDirection: FlexDirection.row,
    justifyContent: Alignment.space_between,
    alignItems: Alignment.center,
  },
  textInput: {
    width: Percentages.percent45,
    textAlign: Alignment.center,
    fontSize: FontSizes.fontLarge6,
    color: Color.white,
    borderBottomWidth: BorderWidth.small1,
    borderBottomColor: Color.spanishGray,
  },
  paddingBottom50: { paddingBottom: 50 },
  bottomTexts: {
    flexDirection: FlexDirection.row,
    justifyContent: Alignment.space_between,
    marginVertical: Spacing.xLarge2,
    width: Percentages.hundred,
  },
  sliderContainer: {
    width: Percentages.hundred,
  },
  skillDesText: {
    marginBottom: rw(Spacing.medium4),
  },
  skillOptionalText: {
    lineHeight: rw(Height.height24),
    marginBottom: rw(Spacing.medium4),
  },
  selectedOption: {
    backgroundColor: Color.iris,
    borderColor: Color.iris,
  },
  unselectedOption: {
    backgroundColor: Color.transparent,
    borderColor: Color.white,
  },
  marginTop10: {
    marginTop: Spacing.medium1,
  },
  divider: {
    width: Percentages.hundred,
    height: Height.height1,
    marginVertical: Spacing.medium4,
    backgroundColor: Color.tabUnselected,
  },
  container: {
    paddingHorizontal: Spacing.medium4,
  },
  inputContainerStyle: {
    marginTop: Spacing.large1,
  },
  inputContainerStyle24: {
    marginTop: Spacing.large3,
  },

  numberContainer: {
    flexDirection: FlexDirection.row,
    flexWrap: FlexDirection.wrap,
    justifyContent: Alignment.space_between,
  },
  item: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    width: Percentages.percent30,
    marginVertical: Spacing.medium2,
    justifyContent: Alignment.center,
  },
  itemEnd: {
    justifyContent: Alignment.flex_end,
  },
  itemStart: {
    justifyContent: Alignment.flex_start,
  },
  text: {
    color: Color.white,
    marginRight: Spacing.medium1,
    fontWeight: FontWeight.medium,
    fontSize: FontSizes.fontMedium1,
  },
  headerText: {
    fontSize: FontSizes.fontMedium5,
    fontWeight: FontWeight.medium,
  },
  modalHeight: {
    maxHeight: Percentages.hundred,
  },
});
