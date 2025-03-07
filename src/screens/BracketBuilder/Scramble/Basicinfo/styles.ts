import { StyleSheet } from 'react-native';
import {
  Color,
  Spacing,
  Alignment,
  Position,
  FontSizes,
  Fonts,
  FlexDirection,
  windowWidth,
  BorderWidth,
} from '@constants/common';
import { rh, rw } from '@utils/commonUtils';

const HeightWidth = {
  profilePic: Spacing.spacing216,
  editIcon: Spacing.xxLarge3,
};

export const styles = StyleSheet.create({
  safeAreaContainer: {
    backgroundColor: Color.black,
  },
  safeArea: {
    backgroundColor: Color.chineseBlack,
    flex: Spacing.xSmall1,
  },
  container: {
    flex: Spacing.xSmall1,
    paddingHorizontal: rw(Spacing.large3),
    marginTop: rh(Spacing.small2),
  },
  editContainer: {
    flex: Spacing.xSmall1,
    marginTop: rh(Spacing.small2),
  },
  setLoc: {
    marginBottom: Spacing.small4,
  },
  setDesc: {
    marginVertical: Spacing.medium2,
  },
  footerBg: {
    height: Spacing.xxxxLarge3,
  },
  profileEdit: {
    bottom: Spacing.xxSmall,
    left: Spacing.spacing105,
    position: Position.absolute,
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
    backgroundColor: Color.arcticLime,
    width: Spacing.xLarge3,
    height: Spacing.xLarge3,
    borderRadius: HeightWidth.editIcon / 2,
  },
  imageStyle: {
    height: Spacing.spacing156,
    width: Spacing.spacing156,
    borderRadius: HeightWidth.profilePic / 2,
  },
  formatText: {
    marginBottom: Spacing.small4,
    marginTop: Spacing.medium1,
  },
  innerInputStyle: {
    marginTop: Spacing.medium1,
  },
  inputContainerStyle: {
    marginTop: Spacing.medium3,
    marginBottom: Spacing.medium1,
  },
  footerStyle: {
    backgroundColor: Color.transparent,
  },
  ratingButtonBg: {
    backgroundColor: Color.chineseBlack,
  },
  profilePicWrapper: {
    marginVertical: Spacing.large4,
  },
  label: {
    marginBottom: Spacing.small3,
    color: Color.white,
    fontSize: FontSizes.fontMedium1,
    fontFamily: Fonts.workSansMedium,
  },
  toggleContainer: {
    flexDirection: FlexDirection.row,
    justifyContent: Alignment.space_between,
    alignItems: Alignment.center,
    marginVertical: Spacing.small2,
  },
  normalText: {
    color: Color.white,
    fontSize: FontSizes.fontSmall4,
    lineHeight: Spacing.large3,
    fontFamily: Fonts.workSansMedium,
    width: windowWidth * 0.7,
  },
  paddingVerticalLarge1: {
    paddingVertical: Spacing.large1,
  },
  marginBottomSmall3: {
    marginVertical: Spacing.large1,
  },
  marginBottomlarge1: {
    marginBottom: Spacing.large1,
  },
  rowFlex: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
  },
  maxPlayerInput: {
    borderBottomWidth: BorderWidth.small1,
    borderBottomColor: Color.gray,
    width: Spacing.spacing100,
    color: Color.white,
    fontSize: FontSizes.fontLarge2,
    paddingBottom: Spacing.small3,
    fontFamily: Fonts.sfProMedium,
    marginTop: Spacing.medium1,
  },
  marginTopLarge: {
    marginTop: Spacing.xLarge2,
  },
  buttonContainer: {
    position: Position.absolute,
    bottom: Spacing.large4,
    alignSelf: Alignment.center,
    backgroundColor: Color.chineseBlack,
    paddingTop: Spacing.small4,
  },
  notAcceptBtnContainer: {
    flexDirection: FlexDirection.row,
    justifyContent: Alignment.space_between,
    marginVertical: Spacing.medium4,
  },
  marginBottomMedium3: {
    marginBottom: Spacing.medium3,
  },
});
