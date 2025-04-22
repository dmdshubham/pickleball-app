import { StyleSheet } from 'react-native';
import {
  Color,
  Spacing,
  BorderRadius,
  Dimension,
  Alignment,
  FlexDirection,
  Height
} from '@constants/common';

export const styles = StyleSheet.create({
  container: {
    flex: Dimension.xxxxSmall2,
    justifyContent: Alignment.flex_end,
  },
  buttonContainer: {
    flexDirection: FlexDirection.row,
    backgroundColor: Color.arcticLime,
    borderRadius: BorderRadius.large6,
    paddingHorizontal: Spacing.medium2,
    marginBottom: Spacing.xLarge1,
    alignItems: Alignment.center,
    height: Height.height56,
    marginHorizontal: Spacing.medium4,
  },
  buttonText: {
    marginLeft: Spacing.medium4,
  },
  messageIcon: {
    color: Color.chineseBlack, 
    marginRight: Dimension.xxxSmall2
  },
})