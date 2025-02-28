import { StyleSheet } from 'react-native';
import {
  Spacing,
  Fonts,
  FontSizes,
  FlexDirection,
  Alignment,
  Color,
  Dimension,
} from '@constants/common';

export const styles = StyleSheet.create({
  container: {
    flex: Dimension.xxxxSmall2,
    alignSelf: Alignment.center,
    justifyContent: Alignment.center,
    marginHorizontal: Spacing.large3,
  },
  subContainer: {
    backgroundColor: Color.black,
    padding: Spacing.large3,
    borderRadius: Spacing.medium4,
  },
  heading: {
    fontSize: FontSizes.fontLarge2,
    fontFamily: Fonts.workSansMedium,
    marginLeft: Spacing.small2,
  },
  buttonsView: {
    flexDirection: FlexDirection.row,
    justifyContent: Alignment.space_between,
  },
});
