import {
  Alignment,
  BorderWidth,
  Color,
  FlexDirection,
  Fonts,
  Percentages,
  Position,
  Spacing,
} from '@constants/common';
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  menuContainer: {
    backgroundColor: Color.jetBlack,
    paddingVertical: Spacing.small4,
  },
  menuItem: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    justifyContent: Alignment.space_between,
    paddingRight: Spacing.medium1,
    paddingVertical: Spacing.medium4,
    borderBottomWidth: BorderWidth.small1,
    borderBottomColor: Color.dimGray,
  },
  rowCenter: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
  },
  menuTextStyle: {
    color: Color.white + Spacing.xxxxLarge3,
    fontFamily: Fonts.workSansMedium,
    fontSize: Spacing.medium4,
    marginLeft: Spacing.large2,
  },
  notificationIconView: {
    height: Spacing.xLarge2,
    width: Spacing.xLarge2,
    alignItems: Alignment.center,
    justifyContent: Alignment.center,
  },
});

export default styles;
