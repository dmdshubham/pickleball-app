import { StyleSheet } from 'react-native';
import {
  Color,
  Dimension,
  Spacing,
  Percentages,
  FlexDirection,
  Fonts,
  Alignment,
  FontSizes,
  Height,
  BorderWidth,
  BorderRadius,
  Width,
} from '@constants/common';

export default StyleSheet.create({
  container: { 
    justifyContent:Alignment.center,
    alignItems:Alignment.center,
    marginBottom: Spacing.large3
  },
  itemContainer: { 
    alignItems: Alignment.center, 
    marginHorizontal: Spacing.small4
  },
  card: {
    width: Width.width40,
    height: Height.height40,
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
    gap: Spacing.medium1,
    borderRadius: BorderRadius.small4,
    backgroundColor: Color.black,
    marginTop: Spacing.small4,
    borderWidth: BorderWidth.small1,
  },
  eventCard: { 
    backgroundColor: Color.black 
  },
  dayText: {
    fontSize: FontSizes.fontMedium1,
    color: Color.white,
    fontFamily: Fonts.workSansMedium,
    lineHeight: Spacing.large3,
  },
  dateText: { 
    fontSize: FontSizes.fontMedium1, 
    fontFamily: Fonts.workSansMedium, 
    color: Color.white 
  },
  eventText: { 
    color: Color.arcticLime 
  },
  dateListContainer: { 
    paddingVertical: Spacing.medium2, 
    marginHorizontal: Spacing.large3 
  },
  modalView: {
    width: Percentages.hundred,
    backgroundColor: Color.black,
    borderTopStartRadius: Spacing.large3,
    borderTopEndRadius: Spacing.large3,
    paddingBottom: Dimension.xxxLarge1,
    maxHeight: Percentages.percent90,
  },
  topHeadingView: {
    backgroundColor: Color.greyDark,
    borderTopStartRadius: Spacing.large3,
    borderTopEndRadius: Spacing.large3,
    flexDirection: FlexDirection.row,
    paddingHorizontal: Spacing.medium4,
    paddingVertical: Spacing.large3,
    justifyContent: Alignment.space_between,
    alignItems: Alignment.center,
  },
  closeImgStyle: {
    width: Dimension.medium1,
  },
  eventCardStyle: {
    marginBottom: Dimension.xxxSmall3,
  },
  underline: {
    height: Height.height2,
    backgroundColor: Color.arcticLime,
    width: Percentages.percent60,
    marginTop: Spacing.small2,
  },
  defaultStyle: {
    height: Height.height2,
    backgroundColor: Color.black,
    width: Percentages.hundred,
    marginTop: Spacing.small2,
  },
  modalHeadText: { 
    color: Color.white, 
    fontSize: FontSizes.fontMedium5, 
    fontFamily: Fonts.workSansRegular
  },
  centeredView:{
    flex: Spacing.xSmall1,
    justifyContent: Alignment.flex_end,
    paddingTop: Spacing.xxLarge3,
    alignItems: Alignment.center,
  }
});
