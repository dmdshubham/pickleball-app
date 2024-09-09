import { StyleSheet } from 'react-native';
import {
  Color,
  Spacing,
  FontWeight,
  BorderRadius,
  FlexDirection,
  windowWidth,
} from '@constants/common';

export const styles = StyleSheet.create({
  listMainView: {
    borderRadius: BorderRadius.medium4,
    flexDirection: FlexDirection.row,
    marginHorizontal: Spacing.medium3,
  },
  listImgView: {
    backgroundColor: Color.black,
    width: windowWidth * 0.35,
    borderTopLeftRadius: BorderRadius.medium4,
    borderBottomLeftRadius: BorderRadius.medium4,
  },
  listTextView: {
    backgroundColor: Color.greyDark,
    flex: Spacing.xSmall1,
    borderTopRightRadius: BorderRadius.medium4,
    borderBottomRightRadius: BorderRadius.medium4,
    padding: Spacing.large1,
    fontWeight: FontWeight.medium,
  },
  dateText: {
    marginTop: Spacing.medium1,
  },
});
