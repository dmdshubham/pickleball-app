import { StyleSheet } from 'react-native';
import {
  Color,
  BorderWidth,
  Alignment,
  windowWidth,
  Flex,
  Height,
} from '../../constants/common';

export const styles = StyleSheet.create({
  topTabItemStyle: {
    flex: Flex.flex1,
  },
  selectedBlackBg: {
    borderBottomWidth: BorderWidth.extraSmall3,
    borderColor: Color.arcticLime,
  },
  alignment: {
    flex: Flex.flex1,
    width: windowWidth / 3,
    height: Height.height45,
    alignItems: Alignment.center,
  },
});
