import { StyleSheet } from 'react-native';
import { Alignment, Color } from '../../../../constants/common';
import { baseTextStyle } from '@components/Footer';

export const styles = StyleSheet.create({
  textWrapper: { alignItems: Alignment.center },
  linkStyles: { color: Color.arcticLime, ...baseTextStyle },
});
