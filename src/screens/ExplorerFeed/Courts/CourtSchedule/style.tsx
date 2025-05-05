import {
  Alignment,
  Color,
  Dimension,
  Height,
  Spacing,
} from '@constants/common';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    backgroundColor: Color.black,
    flexGrow: Dimension.xxxxSmall2,
    flex: Dimension.xxxxSmall2,
    gap: Spacing.large2,
  },
  constainerBg: {
    backgroundColor: Color.chineseBlack,
  },
  headerContainer: {
    backgroundColor: Color.borderColor,
    paddingVertical: Spacing.small2,
    paddingHorizontal: Spacing.medium1,
    height: Height.height48,
    justifyContent: Alignment.center,
  },
  itemContainer: { padding: Spacing.medium2, gap: Spacing.medium2 },
  editButtonAlign: {
    alignItems: Alignment.center,
    paddingTop: Spacing.medium1,
  },
  buttonPadding: {
    paddingHorizontal: Spacing.xxLarge3,
  },
  contentContainer: {
    paddingHorizontal: Spacing.large3,
    alignItems: Alignment.center,
  },
  marginTop4: {
    marginTop: Spacing.small2,
  },
  gap12: {
    gap: 12,
  },
});
