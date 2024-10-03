import {
  Alignment,
  Color,
  FlexDirection,
  Fonts,
  FontSizes,
  Spacing,
} from '@constants/common';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flexDirection: FlexDirection.row,
    justifyContent: Alignment.space_between,
    backgroundColor: Color.greyDark,
    borderRadius: Spacing.large3,
    padding: Spacing.medium4,
    alignItems: Alignment.flex_end,
  },
  subContainer: {
    marginHorizontal: Spacing.large3,
    marginBottom: Spacing.medium4,
    marginTop: Spacing.large3,
  },
  weeklyText: {
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontMedium3,
    lineHeight: Spacing.large3,
    color: Color.white,
  },
  planList: {
    flexDirection: FlexDirection.row,
    alignItems: Alignment.flex_start,
    marginBottom: Spacing.small4,
  },
  marginLeft8: { marginLeft: Spacing.small4 },
});
