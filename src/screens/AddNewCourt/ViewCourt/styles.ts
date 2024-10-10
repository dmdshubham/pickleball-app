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
    marginBottom: Spacing.large3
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
  listItem: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    marginVertical: Spacing.small3,
  },
  iconImage: {
    width: Dimension.xxSmall4,
    height: Dimension.xxSmall2,
    marginRight: Spacing.medium1,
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
    marginVertical: Spacing.medium1,
  },
  bottomSpace: {
    height: Dimension.xxxLarge1,
    backgroundColor: Color.black,
  },
  amenitiesListIconContainer: {
    justifyContent: Alignment.center,
  },
  pencilIcon: {
    marginBottom: Spacing.large2
  }
});
