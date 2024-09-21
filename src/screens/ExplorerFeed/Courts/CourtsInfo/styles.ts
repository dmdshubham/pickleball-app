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
    marginTop: 24,
    marginBottom: 8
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
    marginTop: 24,
  },
  listItem: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    marginVertical: Spacing.small3,
  },
  itemText: {
    marginLeft: Spacing.medium1,
    justifyContent: Alignment.center,
    fontFamily: Fonts.sfProRegular,
    fontSize: FontSizes.fontMedium1,
  },
  horizontalRule: {
    height: Dimension.xxxxSmall2,
    backgroundColor: Color.lightGrey,
    marginVertical: Spacing.large3,
  },
  bottomSpace: {
    height: Dimension.xxxLarge1,
    backgroundColor: Color.black,
  },
  amenitiesListIconContainer: {
    justifyContent: Alignment.center,
  },
  pencilIcon: {
    marginBottom: Spacing.large2,
  },
  map: { 
    height: 300, 
    marginTop: Spacing.large3
  },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
  },
  contactContent: { 
    marginLeft: 10, 
    fontFamily: Fonts.sfProRegular,
    fontSize: FontSizes.fontMedium1
  },
  amenitiesData: {
    flexDirection: 'row',
    marginVertical: 8,
    alignItems: 'center',
  },
  amenitiesContent: {
    marginLeft: 8,
    fontSize: 16,
    fontFamily: Fonts.sfProRegular,
  },
  courtItemContainer: {
    marginBottom: 8
  }
});
