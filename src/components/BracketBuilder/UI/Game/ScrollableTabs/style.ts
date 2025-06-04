import {
  Alignment,
  BorderWidth,
  Color,
  Dimension,
  Flex,
  FlexDirection,
  FontSizes,
  FontWeight,
  Position,
  Spacing,
} from '@constants/common';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  scrollContent: {
    flexGrow: Dimension.xxxxSmall2,
    gap: Spacing.medium4,
    borderBottomWidth: BorderWidth.small1,
    borderColor: Color.aquaMarine1,
  },
  tab: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    paddingVertical: Spacing.medium2,
    marginRight: Spacing.small4,
    flex: Flex.flex1,
    justifyContent: Alignment.center,
  },
  activeTab: {
    backgroundColor: Color.transparent,
  },
  tabText: {
    fontSize: FontSizes.fontMedium1,
    color: Color.aquaMarine1,
    fontWeight: FontWeight.medium,
  },
  activeTabText: {
    color: Color.white,
    fontWeight: FontWeight.semiBold,
  },
  countContainer: {
    backgroundColor: Color.greyDark,
    borderRadius: Spacing.medium2,
    paddingHorizontal: Spacing.small4,
    paddingVertical: Spacing.small1,
    marginLeft: Spacing.small4,
  },
  countText: {
    fontSize: FontSizes.fontSmall4,
    color: Color.white,
    fontWeight: FontWeight.medium,
  },
  activeCountText: {
    color: Color.white,
  },
  indicator: {
    position: Position.absolute,
    bottom: BorderWidth.extraSmall,
    height: BorderWidth.extraSmall3,
    backgroundColor: Color.white,
  },
  container: {
    marginTop: Spacing.large1,
    backgroundColor: Color.jetBlack,
  },
});
