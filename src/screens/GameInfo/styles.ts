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
  Thickness,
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
  },
  playerList: {
    gap: Spacing.medium4,
    marginBottom: Spacing.medium4,
  },
  buttonContainer: {
    bottom: Spacing.xxSmall,
    flexDirection: FlexDirection.row,
    justifyContent: Alignment.space_between,
    alignSelf: Alignment.center,
    backgroundColor: Color.chineseBlack,
    paddingTop: Spacing.small4,
    position: Position.absolute,
    paddingBottom: Spacing.large4,
  },
  buttonGap: {
    width: Spacing.medium4
  },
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
    paddingBottom: Dimension.xxxLarge1,
  },
  permissionHeader: {
    flexDirection: FlexDirection.row,
    paddingHorizontal: Spacing.medium4,
    paddingVertical: Spacing.large3,
    justifyContent: Alignment.space_between,
    backgroundColor: Color.greyDark,
    borderTopStartRadius: Spacing.large3,
    borderTopEndRadius: Spacing.large3,
  },
  permissionBody: {
    marginHorizontal: Spacing.large3,
    marginTop: Spacing.medium4,
  },
  optionsList: {
    gap: Spacing.medium4,
    marginTop: Spacing.small4
  },
  toggleContainer: {
    flexDirection: FlexDirection.row,
    justifyContent: Alignment.space_between,
    alignItems: Alignment.center,
    paddingVertical: Spacing.medium2
  },
  optionView: {
    paddingVertical: Spacing.small4
  },
  optionSeperator: {
    height: Dimension.xxSmall1
  },
  bottonView: {
    height: Height.height400
  },
  joinGameModal: {
    width: Percentages.percent95,
    backgroundColor: Color.chineseBlack,
    borderRadius: BorderRadius.medium4,
    shadowColor: Color.black,
    shadowOffset: {
      width: Dimension.xxxxSmall1,
      height: Spacing.small1,
    },
    shadowOpacity: 0.6,
    shadowRadius: BorderRadius.small2,
    elevation: Thickness.large1,
    paddingBottom: Dimension.medium1,
  },
  centeredView: {
    flex: Spacing.xSmall1,
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
    backgroundColor: 'rgba(0, 0, 0, 0.80)',
  },
  textView: {
    padding: Spacing.large3,
    marginBottom: Spacing.medium4,
  },
  spaceIcon: {
    marginLeft: Spacing.medium2
  }
  
});
