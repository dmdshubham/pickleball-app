import { StyleSheet } from 'react-native';
import {
  Color,
  Spacing,
  FontWeight,
  BorderRadius,
  FlexDirection,
  Alignment,
  Fonts,
  FontSizes,
  Height,
  windowWidth,
} from '@constants/common';

export const styles = StyleSheet.create({
  listMainView: {
    borderRadius: BorderRadius.medium4,
    flexDirection: FlexDirection.row,
    marginHorizontal: Spacing.large3,
    backgroundColor: Color.greyDark
  },
  largMainView: {
    borderRadius: BorderRadius.medium4,
    marginHorizontal: Spacing.large3,
    backgroundColor: Color.greyDark
  },
  listImgView: {
    backgroundColor: Color.greyDark,
    width: Height.height100,
    height: Height.height100,
    borderTopLeftRadius: BorderRadius.medium4,
    borderBottomLeftRadius: BorderRadius.medium4,
  },
  largeImgView: {
    backgroundColor: Color.greyDark,
    width: windowWidth - Spacing.xxxLarge3,
    height: Height.height150,
    borderTopLeftRadius: BorderRadius.medium4,
    borderTopRightRadius: BorderRadius.medium4,
  },
  listTextView: {
    backgroundColor: Color.chineseBlack,
    flex: Spacing.xSmall1,
    borderTopRightRadius: BorderRadius.medium4,
    borderBottomRightRadius: BorderRadius.medium4,
    padding: Spacing.large1,
    fontWeight: FontWeight.medium,
  },
  newsTitle: {
    fontFamily: Fonts.workSansMedium, 
    fontSize: FontSizes.fontSmall4, 
    color: Color.white,
    marginBottom: Spacing.small2
  },
  newsDesc: {
    fontFamily: Fonts.workSansRegular, 
    fontSize: FontSizes.fontSmall2, 
    color: Color.white
  },
  dateTimeContainer: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center, 
      marginTop: Spacing.medium1,
  },
  dateTime: {
    marginLeft: Spacing.small2
  },
});
