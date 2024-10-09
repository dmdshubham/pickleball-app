import { Color, Spacing } from '@constants/common';
import { StyleSheet } from 'react-native';

export const chatChannelStyles = (top: number) =>
  StyleSheet.create({
    container: {
      flex: Spacing.xSmall1,
      backgroundColor: Color.chineseBlack,
      paddingHorizontal: Spacing.medium2,
      paddingTop: top,
    },
  });
