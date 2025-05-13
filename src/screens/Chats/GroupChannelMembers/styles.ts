import {
  Alignment,
  Color,
  FlexDirection,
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
  subView: {
    flexGrow: Spacing.xSmall1,
    padding: Spacing.medium4,
    backgroundColor: Color.jetBlack,
  },
  userItem: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    paddingHorizontal: Spacing.medium4,
    backgroundColor: Color.jetBlack,
    paddingTop: Spacing.medium2,
  },
  name: {
    color: Color.white,
    fontSize: Spacing.medium4,
    fontFamily: Fonts.workSansMedium,
    lineHeight: Spacing.large3,
  },
});

export default styles;
