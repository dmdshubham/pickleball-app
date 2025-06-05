import {
  Alignment,
  BorderRadius,
  BorderWidth,
  Color,
  Flex,
  FlexDirection,
  Height,
  Percentages,
  Position,
  Spacing,
} from '@constants/common';
import { rw } from '@utils/commonUtils';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: Flex.flex1,
  },
  headerTabsContainer: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    justifyContent: Alignment.space_between,
    borderBottomWidth: BorderWidth.small1,
    borderColor: Color.tabUnselected,
    marginBottom: Spacing.medium4,
  },
  titleButtonStyle: {
    width: Percentages.percent45,
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
    height: Height.height56,
  },
  selectedBorder: {
    height: Height.height1,
    width: Percentages.percent50,
    position: Position.absolute,
    left: Spacing.xxSmall,
    backgroundColor: Color.white,
    bottom: Spacing.xxSmall,
  },
  scheduleTabSelectedStyle: {
    right: Spacing.xxSmall,
    left: null,
  },
  fullBorderStyle: {
    width: Percentages.hundred,
    alignSelf: Alignment.center,
  },
  justifyContent: {
    justifyContent: Alignment.center,
    marginHorizontal: Spacing.medium4,
  },
  iconTextContainer: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    marginBottom: Spacing.medium4,
  },
  locationIconStyle: {
    right: rw(Spacing.small1),
  },
  iconWrapperStyle: {
    flex: Flex.flexPoint1,
    alignItems: Alignment.flex_start,
  },
  rightIconWrapperStyle: {
    alignItems: Alignment.flex_end,
    alignSelf: Alignment.flex_end,
    padding: Spacing.small1,
  },
  separatorLine: {
    height: Height.height1,
    width: Percentages.hundred,
    alignSelf: Alignment.center,
    backgroundColor: Color.tabUnselected,
    marginVertical: Spacing.large3,
  },
  playerRowContainer: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    paddingHorizontal: Spacing.medium4,
    paddingVertical: Spacing.medium1,
    backgroundColor: Color.chineseBlack,
    borderRadius: BorderRadius.medium4,
    marginBottom: Spacing.medium4,
  },
  touchableRowContainer: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.center,
    paddingHorizontal: Spacing.medium2,
    paddingVertical: Spacing.medium1,
    backgroundColor: Color.greyDark,
  },
  childrenWrapper: {
    padding: Spacing.medium4,
  },
  infoTabContainer: {
    paddingHorizontal: Spacing.large3,
  },
  scheduleDateTextStyle: {
    marginHorizontal: Spacing.medium1,
    marginBottom: Spacing.medium4,
  },
  userStatusRowContainerStyle: {
    marginBottom: Spacing.medium4,
  },
  statusTextStyle: {
    textTransform: 'capitalize',
  },
  countTextStyle: {
    marginRight: Spacing.small4,
  },
  wantToPlayButton: {
    marginTop: Spacing.medium2,
  },
  gameDayTextStyle: {
    width: Percentages.percent80,
  },
  locationTextStyle: {
    width: Percentages.percent95,
  },
});
