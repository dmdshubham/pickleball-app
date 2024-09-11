import { StyleSheet } from 'react-native';
import {
  Color,
  Spacing,
  Percentages,
  BorderRadius,
  FlexDirection,
  Alignment,
  Dimension,
} from '@constants/common';

export const styles = StyleSheet.create({
  container: {
    backgroundColor: Color.black,
    flexGrow: 1,
  },
  gamesNearByTitleStyle: {
    // marginTop: Spacing.large2,
  },
  hrFlex: {
    flexDirection: 'row',
    alignItems: 'center',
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
    maxHeight: '90%',
  },
  topHeadingView: {
    backgroundColor: Color.greyDark,
    borderTopStartRadius: Spacing.large3,
    borderTopEndRadius: Spacing.large3,
    flexDirection: FlexDirection.row,
    padding: Spacing.large3,
  },
  headingTitleView: {
    flexDirection: 'row',
    // marginLeft: Spacing.medium4,
    flex: Spacing.xSmall1,
    alignItems: 'center',
  },
  closeImgStyle: {
    width: Dimension.medium1,
    alignItems: Alignment.flex_end,
  },
  countStyle: {
    color: '#D9F518',
    marginTop: Spacing.small2,
  },
  flatlistStyle: {
    gap: Spacing.medium4,
  },
  listMainStyle: {
    marginHorizontal: Spacing.medium4,
    marginTop: Spacing.large3,
  },
  clearFiltersWrapper: {
    flexGrow: 1,
    marginLeft: Spacing.medium4,
  },
  optionWrapper: {
    borderRadius: 24,
    borderWidth: 1,
    padding: Spacing.medium4,
    margin: 6,
  },
  optionText: {
    color: Color.white,
  },
});
