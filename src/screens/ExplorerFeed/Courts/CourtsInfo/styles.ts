import {
  Alignment,
  Color,
  Dimension,
  FlexDirection,
  Fonts,
  FontSizes,
  Percentages,
  Position,
  Spacing,
  windowHeight,
} from '@constants/common';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  mainContainer: {
    flex: Dimension.xxxxSmall2,
    backgroundColor: Color.black,
  },
  container: {
    flex: Dimension.xxxxSmall2,
    backgroundColor: Color.black,
  },
  courtContainer: {
    paddingHorizontal: Spacing.medium4,
    marginTop: Spacing.medium4,
    marginBottom: Spacing.large3,
  },
  image: {
    height: windowHeight * 0.3,
    justifyContent: Alignment.flex_start,
  },
  favoriteIcon: {
    position: Position.absolute,
    top: Spacing.medium1,
    right: Spacing.medium1,
  },
  titleContainer: {
    flexDirection: FlexDirection.row,
    justifyContent: Alignment.space_between,
    alignItems: Alignment.center,
    marginTop: Spacing.large3,
    marginBottom: Spacing.small4
  },
  title: {
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontLarge6,
    width: Percentages.percent80,
  },
  editIcon: {
    marginLeft: Spacing.medium1,
  },
  courtInfo: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    marginBottom: Spacing.large3,
    marginTop: Spacing.small4,
  },
  courtsCount: {
    fontFamily: Fonts.sfProRegular,
    fontSize: FontSizes.fontMedium1,
  },
  aboutCourt:{
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontMedium5,
  },
  h3:{
    fontFamily: Fonts.sfProRegular,
    fontSize: FontSizes.fontMedium1,
    marginTop: Spacing.large3,
  },
  bottomSpace: {
    height: Dimension.xxxLarge1,
    backgroundColor: Color.black,
  },
  pencilIcon: {
    marginBottom: Spacing.large2,
  },
  map: { 
    height: 200, 
    marginTop: Spacing.large3,
  },
  courtItemContainer: {
    marginBottom: Spacing.small4
  },
  showAvilibilitiesContainer: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
  },
  marginTop32: {
    marginTop: Spacing.xLarge3,
  },
  marginBottom8: {
    marginBottom: Spacing.small4,
  },
  marginLeft8: {
    marginLeft: 8
  }
});
