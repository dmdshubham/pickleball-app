import {
  BorderRadius,
  BorderWidth,
  Color,
  Fonts,
  Spacing,
} from '@constants/common';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  inputTxt: {
    paddingRight: Spacing.xxLarge3,
    fontSize: Spacing.medium4,
    fontFamily: Fonts.sfProBold,
    lineHeight: Spacing.large3,
    color: Color.white,
  },
  containerStyle: {
    borderWidth: BorderWidth.small1,
    borderColor: Color.shadowGray,
    borderRadius: BorderRadius.medium2,
    paddingHorizontal: Spacing.medium2,
    height: Spacing.xxLarge3,
  },
});
