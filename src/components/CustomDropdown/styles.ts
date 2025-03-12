import {
  Alignment,
  BorderRadius,
  Color,
  Flex,
  FlexDirection,
  Fonts,
  FontSizes,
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
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
    marginBottom: Spacing.large1,
  },
  headerText: {
    fontFamily: Fonts.workSansMedium,
    color: Color.white,
    fontSize: FontSizes.fontMedium3,
    lineHeight: Height.height24,
    marginRight: Spacing.medium2,
  },
  overlay: {
    flex: Flex.flex1,
    backgroundColor: Color.transparent,
  },
  dropdownContainer: {
    position: Position.absolute,
    backgroundColor: Color.chineseBlack,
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
  contentView: { marginLeft: Spacing.medium1 },
  cardTitle: {
    fontFamily: Fonts.workSansMedium,
    color: Color.white,
    fontSize: FontSizes.fontMedium3,
    lineHeight: Height.height24,
  },
  cardSubtitle: {
    fontFamily: Fonts.workSansMedium,
    color: Color.white,
    fontSize: FontSizes.fontSmall1,
    lineHeight: Height.height24,
  },
});
