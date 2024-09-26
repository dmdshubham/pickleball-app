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
    backgroundColor: Color.iris,
    borderRadius: Spacing.large3,
    padding: Spacing.medium4,
    marginVertical: Spacing.large3,
  },
  weeklyText: {
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontMedium3,
    lineHeight: Spacing.large3,
    color: Color.white,
  },
  checkBoxStyle: {
    backgroundColor: Color.chineseBlack,
    height: Spacing.large2,
    width: Spacing.large2,
    justifyContent: Alignment.center,
    alignItems: Alignment.center,
    borderRadius: Spacing.medium1,
  },
});
