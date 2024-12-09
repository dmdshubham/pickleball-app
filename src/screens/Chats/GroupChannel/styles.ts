import { Alignment, Color, Spacing } from '@constants/common';
import { rh } from '@utils/commonUtils';
import { StyleSheet } from 'react-native';

export const chatChannelStyles = (top?: number) =>
  StyleSheet.create({
    container: {
      flex: Spacing.xSmall1,
      backgroundColor: Color.chineseBlack,
      paddingTop: top,
    },
    joinButton: {
      marginBottom: rh(Spacing.medium2),
      marginTop: rh(Spacing.small4),
      alignSelf:Alignment.center
    },
  });
