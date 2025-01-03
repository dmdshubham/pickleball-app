import { StyleSheet } from 'react-native';
import {
  Color,
  Spacing,
  FontWeight,
  BorderRadius,
  FlexDirection,
  windowWidth,
  Alignment,
  Fonts,
  FontSizes,
} from '@constants/common';

export const styles = StyleSheet.create({
  listMainView: {
    borderRadius: BorderRadius.medium4,
    flexDirection: FlexDirection.row,
    marginHorizontal: Spacing.medium3,
    backgroundColor: Color.greyDark
  },
  listImgView: {
    backgroundColor: Color.greyDark,
    width: windowWidth * 0.35,
    height: windowWidth * 0.35,
    borderTopLeftRadius: BorderRadius.medium4,
    borderBottomLeftRadius: BorderRadius.medium4,
  },
  listTextView: {
    backgroundColor: Color.greyDark,
    flex: Spacing.xSmall1,
    borderTopRightRadius: BorderRadius.medium4,
    borderBottomRightRadius: BorderRadius.medium4,
    padding: Spacing.large1,
    fontWeight: FontWeight.medium,
    justifyContent: Alignment.center
  },
  newsTitle: {
    fontFamily: Fonts.workSansMedium, 
    fontSize: FontSizes.fontMedium3, 
    color: Color.white
  },
  dateTimeContainer: {
      flexDirection: FlexDirection.row,
      alignItems: Alignment.center, 
      marginTop: Spacing.medium1,
  },
});
