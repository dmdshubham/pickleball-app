import { StyleSheet } from 'react-native';
import { Color, Spacing, Alignment, Position } from '@constants/common';
import { rh, rw } from '@utils/commonUtils';

const HeightWidth = {
  profilePic: Spacing.spacing216,
  editIcon: Spacing.xxLarge3,
};

export const styles = StyleSheet.create({
  container: {
    flex: Spacing.xSmall1,
    paddingHorizontal: rw(Spacing.large3),
    marginTop:rh(Spacing.small2)
  },
  setLoc: {
    marginBottom: Spacing.small4,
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
  profilePicWrapper:{
    marginVertical: Spacing.large4
  }
});