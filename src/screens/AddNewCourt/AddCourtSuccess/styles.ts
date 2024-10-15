import {
  Alignment,
  BorderRadius,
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
  },
  container: {
    flex: Dimension.xxxxSmall2,
    backgroundColor: Color.black,
  },
  courtContainer: {
    padding: Spacing.large3,
    marginTop: Spacing.medium4,
    marginBottom: Spacing.large3,
    marginHorizontal: Spacing.medium4,
    backgroundColor: Color.black,
    position: Position.absolute,
    bottom: Percentages.percent10,
    height: Percentages.percent50,
    width: Percentages.hundred,
    borderRadius: BorderRadius.medium4,
  },
  image: {
    height: windowHeight,
    justifyContent: Alignment.flex_start,
  },
  favoriteIcon: {
    position: Position.absolute,
    top: Spacing.medium1,
    right: Spacing.medium1,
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
    marginTop: Spacing.small3,
  },
  listItem: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    marginVertical: Spacing.small3,
    width: Percentages.percent50
  },
  itemText: {
    marginLeft: Spacing.medium1,
    justifyContent: Alignment.center,
    fontFamily: Fonts.sfProRegular,
    fontSize: FontSizes.fontSmall2,
  },
  horizontalRule: {
    height: Dimension.xxxxSmall2,
    backgroundColor: Color.lightGrey,
    marginVertical: Spacing.medium1,
  },
  bottomSpace: {
    height: Dimension.xxxLarge1,
    backgroundColor: Color.black,
    position: Position.absolute,
    bottom: Percentages.zero,
    width: Percentages.percent110,
  },
  amenitiesListIconContainer: {
    justifyContent: Alignment.center,
  },
  linearGradient: {
    flex: Spacing.xSmall1,
    paddingLeft: Spacing.medium4,
    paddingRight: Spacing.medium4,
    borderRadius: BorderRadius.small3
  },
  facilitiesStyle: { 
    marginTop: Spacing.large2,
    fontSize: FontSizes.fontSmall2,
    lineHeight: Dimension.xxSmall2
  },
  iconImage: {
    width: Dimension.xxSmall4,
    height: Dimension.xxSmall2,
    marginRight: Spacing.medium1,
  },
});
