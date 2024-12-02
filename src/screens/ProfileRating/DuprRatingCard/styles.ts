import {
  Alignment,
  BorderRadius,
  Color,
  Dimension,
  FlexDirection,
  Fonts,
  FontSizes,
  Percentages,
  Spacing,
} from '@constants/common';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  gradient: {
    height: 250,
    padding: Spacing.medium4,
    borderRadius: BorderRadius.medium4,
  },
  subCard: {
    borderRadius: BorderRadius.medium4,
    paddingVertical: Spacing.medium4,
    paddingHorizontal: Spacing.medium4,
    height: Dimension.xxxxLarge2,
  },
  subCardContent: {
    backgroundColor: Color.dimBlue,
    width: Percentages.percent50,
  },
  secondCardContent: {
    width: Percentages.percent40,
  },
  typeText: {
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontMedium2,
  },
  ratingText: {
    fontFamily: Fonts.workSansExtraBold,
    fontSize: FontSizes.fontLarge3,
    paddingTop:Spacing.medium3
  },
  idText: {
    fontFamily: Fonts.workSansExtraBold,
    fontSize: FontSizes.fontLarge1,
  },
  duprSuccessText: {
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontLarge6,
  },
  continueNote: {
    fontFamily: Fonts.sfProRegular,
    fontSize: FontSizes.fontMedium1,
    marginTop: Spacing.small4,
  },
  innerCard: {
    flexDirection: FlexDirection.row,
    justifyContent: Alignment.space_between,
    top: Spacing.xxxLarge4,
  },
  mainConteiner: {
    flexDirection: FlexDirection.row,
    justifyContent: Alignment.space_between,
    alignItems: Alignment.flex_end,
  },
  singlesContainer: { 
    flexDirection: FlexDirection.row, 
    justifyContent: Alignment.space_around 
  },
  duprLogo: { 
    marginLeft: Spacing.xxxxLarge2, 
    marginBottom: Spacing.medium1 
  },
  doublesContainer:{ 
    flexDirection: FlexDirection.row, 
    justifyContent: Alignment.space_around, 
    paddingLeft: Spacing.medium4
  }
});
