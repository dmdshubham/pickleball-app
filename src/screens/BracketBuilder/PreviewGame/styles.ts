import { StyleSheet } from 'react-native';
import {
  Color,
  Spacing,
  BorderRadius,
  FontSizes,
  FlexDirection,
  Alignment,
  Dimension,
  Position,
  Percentages,
  BorderWidth,
  ResizeMode,
  Height,
  windowHeight,
  FontWeight,
} from '@constants/common';

export const styles = StyleSheet.create({
  container: {
    flex: Spacing.xSmall1,
    backgroundColor: Color.chineseBlack,
  },
  organiserView: {
    flexDirection: FlexDirection.row,
    paddingHorizontal: Spacing.medium4,
    paddingVertical: Spacing.medium2,
    backgroundColor: Color.greyDark,
    borderRadius: BorderRadius.medium4,
    marginBottom: Spacing.large3,
    alignItems: Alignment.center,
    justifyContent: Alignment.space_between,
  },
  leftContainer: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
  },
  circle: {
    width: Dimension.xSmall2,
    height: Dimension.xSmall2,
    borderRadius: BorderRadius.medium3,
    borderWidth: BorderWidth.extraSmall1,
    borderColor: Color.white,
  },
  image: {
    width: Percentages.hundred,
    height: Percentages.hundred,
    resizeMode: ResizeMode.cover,
    borderRadius: BorderRadius.medium3,
  },
  organiserText: {
    marginLeft: Spacing.medium4
  },
  gameDetailView: {
    paddingHorizontal: Spacing.large3,
    paddingVertical: Spacing.large3
  },
  addPlayerView: {
    flexDirection: FlexDirection.row,
    justifyContent: Alignment.space_between,
    marginTop: Spacing.xLarge3,
    marginBottom: Spacing.medium4,
  },
  plusIconView: {
    height: Dimension.xSmall3,
    width: Dimension.xSmall3,
    backgroundColor: Color.arcticLime,
    borderRadius: BorderRadius.medium4,
    justifyContent: Alignment.center,
    alignItems: Alignment.center
  },
  flexRow: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    marginVertical: Spacing.small4, 
  },
  playerCount: {
    marginLeft: Spacing.small4,
    fontSize: FontSizes.fontMedium1,
    fontWeight:FontWeight.medium
  },
  playerList: {
    gap: Spacing.medium4,
    marginBottom: Spacing.medium4,
  },
  buttonContainer: {
    position: Position.absolute,
    bottom: Spacing.large4,
    alignSelf: Alignment.center,
    backgroundColor: Color.chineseBlack,
    paddingTop: Spacing.small4,
  },
  bottonView: {
    height: Height.height400
  },
  singlesBatImg: {
    height: windowHeight * 0.04,
    width: windowHeight * 0.04,
    borderRadius: windowHeight * 0.02,
    backgroundColor: Color.black,
    alignItems: Alignment.center,
    justifyContent: Alignment.center,
  },
  rightMargin: {
    marginRight: Spacing.medium4,
  },
  cardHeaderView: {
    borderTopLeftRadius: BorderRadius.medium4,
    borderTopRightRadius: BorderRadius.medium4,
    paddingHorizontal: Spacing.large2,
    paddingVertical: Spacing.large1,
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    backgroundColor: Color.arcticLime,
    justifyContent: Alignment.flex_start,
  },
  fontMedium500:{
    fontWeight:FontWeight.medium
  },
  descriptionContainer:{
    flexDirection: FlexDirection.row, gap: Spacing.medium1, marginTop: Spacing.medium3
  }
});
