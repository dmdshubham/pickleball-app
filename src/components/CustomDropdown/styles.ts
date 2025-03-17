import {
  Alignment,
  BorderRadius,
  Color,
  Flex,
  FlexDirection,
  Fonts,
  FontSizes,
  FontWeight,
  Height,
  Position,
  Spacing,
} from '@constants/common';
import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  header: {
    backgroundColor: Color.greyDark,
    height: Height.height80,
    flexDirection: FlexDirection.row,
    padding:Spacing.xSmall1,
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
    marginBottom: Spacing.large1,
  },
  headerText: {
    fontFamily: Fonts.workSansMedium,
    color: Color.white,
    fontSize: FontSizes.fontMedium1,
    lineHeight: Height.height24,
    marginRight: Spacing.medium2,
    fontWeight:FontWeight.medium,
  },
  overlay: {
    flex: Flex.flex1,
    backgroundColor: Color.transparent,
  },
  dropdownContainer: {
    position: Position.absolute,
    backgroundColor: Color.chineseBlack,
    // height:"100%",
    paddingBottom: Spacing.medium4,
  },
  card: {
    backgroundColor: Color.greyDark,
    height: Height.height80,
    borderRadius: BorderRadius.medium4,
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    paddingHorizontal: Spacing.medium4,
    marginTop: Spacing.medium4,
  },
  contentView: { marginLeft: Spacing.medium1},
  cardTitle: {
    fontFamily: Fonts.workSansMedium,
    color: Color.white,
    fontSize: FontSizes.fontMedium1,
    lineHeight: Height.height24,
    fontWeight: FontWeight.medium
  },
  cardSubtitle: {
    fontFamily: Fonts.workSansMedium,
    color: Color.white,
    fontSize: FontSizes.fontSmall1,
    lineHeight: Height.height24,
  },
});
