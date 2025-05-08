import {
  Alignment,
  BorderRadius,
  BorderWidth,
  Color,
  Dimension,
  Fonts,
  FontSizes,
  Height,
  Spacing,
} from '@constants/common';
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  title: {
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontMedium3,
    color: Color.white,
    marginLeft: Spacing.large2,
  },
  searchContainer: {
    padding: Spacing.medium4,
    paddingBottom: Spacing.xxSmall,
    backgroundColor: Color.jetBlack,
    paddingTop: Spacing.large2,
  },
  searchBox: {
    height: Height.height48,
  },
  searchTitle: {
    fontFamily: Fonts.interRegular,
    fontSize: FontSizes.fontMedium1,
    color: Color.white,
    marginLeft: Spacing.large2,
  },
  addButton: {
    paddingVertical: Spacing.small5,
    borderRadius: BorderRadius.large5,
    width: Spacing.spacing90,
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
    borderWidth: BorderWidth.small1,
    borderColor: Color.arcticLime,
  },
  addMemberStyle: {
    marginTop: Spacing.large2,
    marginLeft: Spacing.large2,
  },
  userProfileImage: {
    height: Dimension.medium1,
    width: Dimension.medium1,
    borderRadius: Dimension.xxxLarge4,
    backgroundColor: Color.gray,
    marginRight: Spacing.medium4,
    borderWidth: BorderWidth.small1,
    borderColor: Color.white,
  },
});

export default styles;
