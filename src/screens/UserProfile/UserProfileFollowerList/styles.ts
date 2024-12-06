import {
  Alignment,
  Color,
  Dimension,
  FlexDirection,
  Fonts,
  FontSizes,
  Spacing,
  Thickness,
} from '@constants/common';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: Dimension.xxxxSmall2,
    backgroundColor: Color.chineseBlack,
  },
  chatHeaderWrapper: {
    paddingTop: Spacing.large3,
    paddingHorizontal: Spacing.large3,
  },
  safeAreaContianer: {
    flex: Dimension.xxxxSmall2,
    backgroundColor: Color.chineseBlack,
  },
  headerTitle: {
    fontFamily: Fonts.workSansMedium,
    fontSize: FontSizes.fontMedium3,
    color: Color.white,
    marginLeft: Spacing.large2,
  },
  tabWrapper: {
    paddingVertical: Dimension.xxSmall2,
    marginTop: Spacing.small4,
  },
  topTabBottomBar: {
    borderBottomColor: Color.aquaMarine1,
    borderBottomWidth: Thickness.medium1,
  },
  topTabButton: {
    paddingBottom: Spacing.small4,
    paddingHorizontal: Spacing.medium1,
  },
  scrollContent: {
    paddingHorizontal: Spacing.medium4,
    flexDirection: FlexDirection.row,
    justifyContent: Alignment.space_between,
  },
});
